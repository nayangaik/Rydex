"use client";

import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import {
  clearUserData,
  setAuthInitialized,
  setAuthRestoreFailed,
  setIsAuthenticated,
  setUserData,
} from "@/redux/userSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import { normalizeApiError } from "@/lib/apiError";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthNextStep, AuthResponse, AuthStep, OtpMode, SignupCredentials } from "@/types/auth.types";
import { useToast } from "@/contexts/ToastContext";


const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_OTP = ["", "", "", "", "", ""];
const OTP_RESEND_COOLDOWN_SECONDS = 60;
const GOOGLE_OAUTH_ERRORS: Record<string, string> = {
  GOOGLE_OAUTH_DENIED: "Google sign-up was cancelled.",
  GOOGLE_ACCOUNT_CONFLICT: "This Google account cannot be linked to that Rydex account.",
  GOOGLE_ACCOUNT_RESTRICTED: "This Rydex account cannot sign in.",
  GOOGLE_MFA_LOCKED: "Sign-in verification is temporarily locked. Please try again later.",
  GOOGLE_IDENTITY_INVALID: "Google could not verify your account. Please try again.",
  GOOGLE_AUTHENTICATION_FAILED: "Google sign-up could not be completed. Please try again.",
  GOOGLE_CALLBACK_INVALID: "Google returned an invalid sign-up response. Please try again.",
  GOOGLE_TOKEN_EXCHANGE_FAILED: "Google sign-up could not be completed. Please try again.",
  OAUTH_STATE_INVALID: "This Google sign-up link expired or was already used. Please try again.",
  OTP_DELIVERY_FAILED: "We could not send a verification code. Please restart Google sign-up.",
};

function isUserRole(value: string | null): value is NonNullable<AuthResponse["role"]> {
  return value === "RIDER" || value === "VENDOR" || value === "ADMIN";
}

function isAccountStatus(
  value: string | null
): value is NonNullable<AuthResponse["accountStatus"]> {
  return (
    value === "PENDING" ||
    value === "ACTIVE" ||
    value === "SUSPENDED" ||
    value === "BLOCKED" ||
    value === "DELETED"
  );
}

function errorData(error: unknown): AuthResponse {
  const data = normalizeApiError(error).data;
  return data && typeof data === "object" ? (data as AuthResponse) : {};
}

function errorStatus(error: unknown) {
  return normalizeApiError(error).status;
}

function errorMessage(error: unknown, fallback: string) {
  const normalized = normalizeApiError(error);
  if (normalized.kind !== "unknown") return normalized.message;
  if (
    error instanceof Error &&
    error.message === "The server did not return a reset token."
  ) {
    return error.message;
  }
  return fallback;
}

export function useAuthModal(
  open: boolean,
  onClose: () => void,
  onLogout?: () => void
) {

  const [step, setStep] = useState<AuthStep>("login");
  const [otpMode, setOtpMode] = useState<OtpMode>("EMAIL_VERIFICATION");
  const [resendSeconds, setResendSeconds] = useState(0);
  const [recoveryContinuation, setRecoveryContinuation] = useState(false);
  const [passwordRecoveryStage, setPasswordRecoveryStage] = useState<"email" | "otp" | "password" | null>(null);
  const [passwordResetToken, setPasswordResetToken] = useState<string | null>(null);
  const signupCredentials = useRef<SignupCredentials | null>(null);
  const googleOAuthReturnProcessed = useRef(false);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const { setAccessToken, clearAccessToken } = useAuth();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(EMPTY_OTP);
  const [loading, setLoading] = useState(false);

  // Reset form state when modal closes
  useEffect(() => {
    if (!open) {
      setLoading(false);
      setStep("login");
      setPassword("");
      setOtp(EMPTY_OTP);
      signupCredentials.current = null;
      setResendSeconds(0);
      setRecoveryContinuation(false);
      setPasswordRecoveryStage(null);
      setPasswordResetToken(null);
    }
  }, [open]);

  // OTP resend countdown
  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(
      () => setResendSeconds((s) => s - 1),
      1000
    );
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  // ─── OTP input helpers ────────────────────────────────────────────────────

  const handleOtpChange = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "");

    if (digits.length > 1) {
      const pasted = digits.slice(0, 6).split("");
      const next = [...EMPTY_OTP];
      pasted.forEach((digit, offset) => {
        if (index + offset < next.length) next[index + offset] = digit;
      });
      setOtp(next);
      otpRefs.current[Math.min(index + pasted.length, next.length - 1)]?.focus();
      return;
    }

    const updated = [...otp];
    updated[index] = digits;
    setOtp(updated);
    if (digits && index < updated.length - 1) otpRefs.current[index + 1]?.focus();
  };

  // ─── Auth helpers ─────────────────────────────────────────────────────────

  const finishAuthentication = useCallback(async (data: AuthResponse) => {

    if (!data.accessToken || !data.sessionId || !data.userId || !data.role) {
      toast.error(
        "Authentication completed without valid session details. Please try signing in again."
      );
      return;
    }

    setAccessToken(data.accessToken);
    const role = data.role;

    dispatch(
      setUserData({
        userId: data.userId,
        sessionId: data.sessionId,
        accessToken: data.accessToken,
        name: data.name,
        email: data.email,
        role,
        accountStatus: data.accountStatus,
        isVerified: data.isVerified,
      })
    );
    dispatch(setIsAuthenticated(true));
    dispatch(setAuthInitialized(true));
    dispatch(setAuthRestoreFailed(false));
    setPassword("");
    setOtp(EMPTY_OTP);
    signupCredentials.current = null;
    setRecoveryContinuation(false);
    toast.success("Welcome to Rydex! You are now signed in.");
    onClose();
  }, [dispatch, onClose, setAccessToken, toast]);

  const showOtpStep = useCallback((mode: OtpMode, message: string) => {
    setOtpMode(mode);
    setStep("otp");
    setOtp(EMPTY_OTP);
    setRecoveryContinuation(false);
    setResendSeconds(OTP_RESEND_COOLDOWN_SECONDS);
    toast.info(message);
  }, [toast]);

  const applyRegisterResponse = async (status: number, data: AuthResponse) => {

    if (status === 201 && data.nextStep === "AUTHENTICATED") {
      await finishAuthentication(data);
      return;
    }
    if (
      (status === 201 || status === 202) &&
      data.nextStep === "EMAIL_VERIFICATION"
    ) {
      showOtpStep(
        "EMAIL_VERIFICATION",
        data.message || "A verification code has been sent to your email.",
        
      );
      return;
    }
    if (status === 202 && data.nextStep === "RISK_OTP_VERIFICATION") {
      showOtpStep(
        "RISK_OTP_VERIFICATION",
        data.message ||
        "Additional security verification is required. Enter the code we sent you."
      );
      return;
    }
    if (
      status === 202 &&
      data.nextStep === "ACCOUNT_RECOVERY_VERIFICATION"
    ) {
      showOtpStep(
        "ACCOUNT_RECOVERY",
        data.message || "Verify your account to continue recovery."
      );
      return;
    }
    toast.error(
      data.message ||
      "The server returned an unsupported sign-up step. Please try again."
    );
  };

  useEffect(() => {
    if (!open || googleOAuthReturnProcessed.current) return;

    const query = new URLSearchParams(window.location.search);
    if (query.get("google_oauth") !== "1") return;

    googleOAuthReturnProcessed.current = true;
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    window.history.replaceState({}, document.title, window.location.pathname);

    const error = query.get("error");
    if (error) {
      toast.error(
        GOOGLE_OAUTH_ERRORS[error] || "Google sign-up failed. Please try again."
      );
      return;
    }

    const nextStep = query.get("step");
    const otpSteps: Partial<Record<string, { mode: OtpMode; message: string }>> = {
      STEP_UP_MFA_VERIFICATION: {
        mode: "STEP_UP_MFA",
        message: "Verify this sign-in with the code sent to your email.",
      },
      ACCOUNT_RECOVERY_MFA_VERIFICATION: {
        mode: "ACCOUNT_RECOVERY_MFA",
        message: "Verify this sign-in with the code sent to your email.",
      },
      EMAIL_VERIFICATION: {
        mode: "EMAIL_VERIFICATION",
        message: "Enter the verification code sent to your email.",
      },
    };

    if (nextStep) {
      const otpStep = otpSteps[nextStep];
      if (otpStep) {
        showOtpStep(otpStep.mode, otpStep.message);
      } else {
        toast.error("Google sign-up returned an unsupported verification step.");
      }
      return;
    }

    const accessToken = fragment.get("accessToken");
    const role = fragment.get("role");
    const accountStatus = fragment.get("accountStatus");
    if (
      !accessToken ||
      fragment.get("action") !== "AUTHENTICATED" ||
      !isUserRole(role) ||
      !isAccountStatus(accountStatus)
    ) {
      toast.error("Google sign-up did not return a valid session. Please try again.");
      return;
    }

    const data: AuthResponse = {
      success: fragment.get("success") === "true",
      message: fragment.get("message") || undefined,
      action: fragment.get("action") || undefined,
      accessToken,
      sessionId: fragment.get("sessionId") || undefined,
      userId: fragment.get("userId") || undefined,
      name: fragment.get("name") || undefined,
      email: fragment.get("email") || undefined,
      role,
      accountStatus,
      isVerified: fragment.get("isVerified") === "true",
    };

    if (
      !data.sessionId ||
      !data.userId ||
      !data.email ||
      data.accountStatus !== "ACTIVE" ||
      data.isVerified !== true
    ) {
      toast.error("Google sign-up returned incomplete account details. Please sign in again.");
      return;
    }

    void finishAuthentication(data);
  }, [finishAuthentication, open, showOtpStep, toast]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !emailPattern.test(cleanEmail)) return toast.error("Please enter a valid email.");
    if (!password) return toast.error("Please enter your password.");

    setLoading(true);
    try {
      const response = await api.post<AuthResponse>("/api/auth/signin", {
        email: cleanEmail,
        password,
      }, { errorHandling: "local" });
      if (response.data.nextStep === "AUTHENTICATED") {
        await finishAuthentication(response.data);
      } else if (response.data.nextStep === "EMAIL_VERIFICATION") {
        showOtpStep("EMAIL_VERIFICATION", response.data.message || "Please verify your email to finish signing in.");
      } else if (response.data.nextStep === "STEP_UP_MFA_VERIFICATION") {
        showOtpStep("STEP_UP_MFA", response.data.message || "Verify this device to finish signing in.");
      } else if (response.data.nextStep === "ACCOUNT_RECOVERY_MFA_VERIFICATION") {
        showOtpStep("ACCOUNT_RECOVERY_MFA", response.data.message || "Verify account ownership to recover your account.");
      } else if (response.data.action === "SIGNUP_REQUIRED" || response.data.nextStep === "SIGNUP") {
         setStep("signup");
         toast.error(response.data.message || "Please sign up first to create your account.");
       }else {
        toast.error(response.data.message || "The server returned an unsupported sign-in step.");
      }
    } catch (error: unknown) {
      const data = errorData(error);
      if (data.nextStep === "EMAIL_VERIFICATION") {
        showOtpStep("EMAIL_VERIFICATION", errorMessage(error, "Please verify your email to finish signing in."));
      } else if (data.nextStep === "STEP_UP_MFA_VERIFICATION") {
        showOtpStep("STEP_UP_MFA", errorMessage(error, "Verify this device to finish signing in."));
      } else if (data.nextStep === "ACCOUNT_RECOVERY_MFA_VERIFICATION") {
        showOtpStep("ACCOUNT_RECOVERY_MFA", errorMessage(error, "Verify account ownership to recover your account."));
      } else {
        toast.error(errorMessage(error, "Login failed."));
      }
    } finally {
      setLoading(false);
    }
  };

const handleGoogleLogin = async () => {

  setLoading(true);

  try {
    const response = await api.get<{ authorizationUrl?: string }>("/api/auth/google", {
      params: {
        intent: "GOOGLE_OAUTH_SIGNUP",
      },
    });

    const { authorizationUrl } = response.data;

    if (!authorizationUrl) {
      throw new Error("Google authorization URL was not received.");
    }

    window.location.assign(authorizationUrl);
  } catch (error: unknown) {
    setLoading(false);

    toast.error(
      error instanceof Error
        ? error.message
        : "Google sign-up failed."
    );
  }
};

  const startPasswordRecovery = () => { setPasswordRecoveryStage("email"); setPasswordResetToken(null); };
  const sendPasswordRecoveryCode = async (value: string) => {
    const cleanEmail = value.trim().toLowerCase();
    if (!emailPattern.test(cleanEmail)) return toast.error("Please enter a valid email.");
    setEmail(cleanEmail); setLoading(true);
    try {
      const { data } = await api.post<AuthResponse>("/api/auth/forgot-password", { email: cleanEmail }, { errorHandling: "local" });
      setPasswordRecoveryStage("otp"); toast.success(data.message || "If the account exists, a verification code has been sent.");
    } catch (error) { toast.error(errorMessage(error, "Could not send the verification code.")); }
    finally { setLoading(false); }
  };
  const verifyPasswordRecoveryCode = async (code: string) => {
    if (!/^\d{6}$/.test(code)) return toast.error("Enter the full 6-digit code.");
    setLoading(true);
    try {
      const { data } = await api.post<AuthResponse>("/api/auth/verify-password-reset-otp", { email: email.trim().toLowerCase(), otp: code }, { errorHandling: "local" });
      if (!data.resetToken) throw new Error("The server did not return a reset token.");
      setPasswordResetToken(data.resetToken); setPasswordRecoveryStage("password"); toast.success("Email verified. Choose your new password.");
    } catch (error) { toast.error(errorMessage(error, "Code verification failed.")); }
    finally { setLoading(false); }
  };
  const resetPassword = async (newPassword: string) => {
    if (newPassword.length < 8 || newPassword.length > 128) return toast.error("Password must be between 8 and 128 characters.");
    if (!passwordResetToken) return toast.error("Please verify your email again.");
    setLoading(true);
    try {
      const { data } = await api.post<AuthResponse>("/api/auth/reset-password", { reset_token: passwordResetToken, new_password: newPassword }, { errorHandling: "local" });
      setPassword(""); setPasswordResetToken(null); setPasswordRecoveryStage(null); setStep("login");
      setAccessToken(null); dispatch(clearUserData());
      toast.success(data.message || "Password changed successfully. Please sign in.");
    } catch (error) { toast.error(errorMessage(error, "Password could not be changed.")); }
    finally { setLoading(false); }
  };

  const handleSignUp = async () => {

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || cleanName.length > 120)
      return toast.error("Name must be between 1 and 120 characters.");
    if (
      !cleanEmail ||
      cleanEmail.length > 255 ||
      !emailPattern.test(cleanEmail)
    )
      return toast.error(
        "Enter a valid email address (up to 255 characters)."
      );
    if (password.length < 8 || password.length > 128)
      return toast.error("Password must be between 8 and 128 characters.");

    const credentials = { name: cleanName, email: cleanEmail, password };
    signupCredentials.current = credentials;
    setLoading(true);

    try {
      const response = await api.post<AuthResponse>(
        "/api/auth/register",
        credentials,
        { errorHandling: "local" }
      );
      await applyRegisterResponse(response.status, response.data);
    } catch (error: unknown) {
      const data = errorData(error);
      const status = errorStatus(error);
      if (status === 409 && data.action === "CREDENTIALS_SIGNIN") {
        setEmail(cleanEmail);
        setStep("login");
        toast.error(
          errorMessage(error, "This account already exists. Please sign in.")
        );
      } else if (status === 409 && data.action === "GOOGLE_SIGNIN") {
        toast.error(
          errorMessage(error,
          "This account uses Google. Click Continue with Google to sign in."
          )
        );
      } else {
        toast.error(errorMessage(error, "Registration failed. Please try again."));
      }
    } finally {
      setLoading(false);
    }
  };

  const retrySignupAfterRiskCheck = async () => {
    const credentials = signupCredentials.current;
    if (!credentials) {
      setStep("signup");
      toast.error("Please re-submit your sign-up details to continue.");
      return;
    }
    const response = await api.post<AuthResponse>(
      "/api/auth/register",
      credentials,
      { errorHandling: "local" }
    );
    await applyRegisterResponse(response.status, response.data);
  };

  const applyVerificationResponse = async (data: AuthResponse) => {
    if (data.nextStep === "EMAIL_VERIFICATION") {
      showOtpStep("EMAIL_VERIFICATION", data.message || "Please verify your email to finish signing in.");
      return;
    }
    if (data.nextStep === "STEP_UP_MFA_VERIFICATION") {
      showOtpStep("STEP_UP_MFA", data.message || "Verify this device to finish signing in.");
      return;
    }
    if (data.nextStep === "ACCOUNT_RECOVERY_MFA_VERIFICATION") {
      showOtpStep("ACCOUNT_RECOVERY_MFA", data.message || "Verify account ownership to continue signing in.");
      return;
    }
    switch (data.nextStep) {
      case "RETRY_SIGNUP":
        if (otpMode !== "RISK_OTP_VERIFICATION") {
          toast.error(
            "This code does not match the current verification step. Please request a new code."
          );
          return;
        }
        setOtp(EMPTY_OTP);
        await retrySignupAfterRiskCheck();
        return;
      case "AUTHENTICATED":
        if (otpMode === "RISK_OTP_VERIFICATION") break;
        await finishAuthentication(data);
        return;
      case "ACCOUNT_RECOVERY":
        if (otpMode !== "ACCOUNT_RECOVERY") break;
        setOtp(EMPTY_OTP);
        setRecoveryContinuation(true);
        setResendSeconds(0);
        toast.success(
          "Email ownership is verified. Additional recovery verification is required to restore this account."
        );
        return;
    }

    toast.error(
      data.message ||
      "The verification response did not match the current step. Please try again."
    );
  };

  const restartSignupFlow = (message: string) => {
    setStep("signup");
    setOtpMode("EMAIL_VERIFICATION");
    setOtp(EMPTY_OTP);
    setRecoveryContinuation(false);
    setResendSeconds(0);
    toast.error(message);
  };

  const restartSigninFlow = (message: string) => {
    setStep("login");
    setOtpMode("EMAIL_VERIFICATION");
    setOtp(EMPTY_OTP);
    setRecoveryContinuation(false);
    setResendSeconds(0);
    toast.error(message);
  };

  const handleVerifyOtpError = (error: unknown) => {
    const status = errorStatus(error);
    const data = errorData(error);
    const message = errorMessage(error, "Code verification failed.");

    if (data.action === "RESTART_SIGNUP") {
      restartSignupFlow(
        errorMessage(error, "Please sign up again to request a new OTP.")
      );
      return;
    }

    if (data.action === "RESTART_SIGNIN") {
      restartSigninFlow(errorMessage(error, "Please sign in again to request a new OTP."));
      return;
    }

    if (status === 400 && typeof data.attemptsRemaining === "number") {
      toast.error(
        `${message} ${data.attemptsRemaining} attempt(s) remaining.`
      );
    } else if (status === 429) {
      toast.error(message);
    } else {
      toast.error(message);
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (!/^\d{6}$/.test(code))
      return toast.error("Please enter the full 6-digit code.");

    setLoading(true);
    try {
      // otp_challenge_id is HttpOnly — the browser sends it automatically
      const response = await api.post<AuthResponse>(
        "/api/auth/verify-otp",
        { otp: code },
        { withCredentials: true, errorHandling: "local" }
      );
      await applyVerificationResponse(response.data);
    } catch (error: unknown) {
      handleVerifyOtpError(error);
    } finally {
      setLoading(false);
    }
  };

  const applyResendResponse = (data: AuthResponse) => {
    const modeByNextStep: Partial<Record<AuthNextStep, OtpMode>> = {
      RISK_OTP_VERIFICATION: "RISK_OTP_VERIFICATION",
      ACCOUNT_RECOVERY_VERIFICATION: "ACCOUNT_RECOVERY",
      ACCOUNT_RECOVERY_MFA_VERIFICATION: "ACCOUNT_RECOVERY_MFA",
      STEP_UP_MFA_VERIFICATION: "STEP_UP_MFA",
      EMAIL_VERIFICATION: "EMAIL_VERIFICATION",
    };
    const nextMode = data.nextStep
      ? modeByNextStep[data.nextStep]
      : undefined;
    if (!nextMode)
      return toast.error("The server returned an unsupported resend step.");

    setOtpMode(nextMode);
    setOtp(EMPTY_OTP);
    setRecoveryContinuation(false);
    toast.success(data.message || "A new verification code has been sent.");
    setResendSeconds(OTP_RESEND_COOLDOWN_SECONDS);
  };

  const handleResendOtp = async () => {
    if (resendSeconds > 0 || loading) return;
    setLoading(true);

    try {
      const response = await api.post<AuthResponse>("/api/auth/resend-otp", {}, { errorHandling: "local" });
      applyResendResponse(response.data);
    } catch (error: unknown) {
      const data = errorData(error);
      if (
        otpMode === "RISK_OTP_VERIFICATION" &&
        data.action === "RESTART_SIGNUP"
      ) {
        restartSignupFlow(
          errorMessage(error,
          "Start sign-up again to receive a new verification challenge."
          )
        );
        return;
      }
      if (typeof data.retryAfterSecs === "number") {
        setResendSeconds(Math.max(0, data.retryAfterSecs));
      }
      toast.error(errorMessage(error, "Failed to resend the code."));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setLoading(false);
    onClose();
  };

  const handleLogout = async () => {
    try {
      await api.post("/api/auth/logout", {}, { withCredentials: true, errorHandling: "local" });
      clearAccessToken();
      dispatch(clearUserData());
      onLogout?.();
      router.push("/");
    } catch (error: unknown) {
      toast.error(errorMessage(error, "Logout failed. Please try again."));
    }
  };

  const switchToLogin = () => setStep("login");
  const switchToSignup = () => setStep("signup");
  const togglePasswordVisibility = () => setShowPassword((v) => !v);

  return {
    step,
    passwordRecoveryStage,
    setPasswordRecoveryStage,
    startPasswordRecovery,
    sendPasswordRecoveryCode,
    verifyPasswordRecoveryCode,
    resetPassword,
    setStep,
    otpMode,
    resendSeconds,
    recoveryContinuation,
    otpRefs,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    otp,
    loading,
    handleLogin,
    handleGoogleLogin,
    handleSignUp,
    switchToLogin,
    switchToSignup,
    togglePasswordVisibility,
    handleOtpChange,
    handleVerifyOtp,
    handleResendOtp,
    handleClose,
    handleLogout,
  };
}
