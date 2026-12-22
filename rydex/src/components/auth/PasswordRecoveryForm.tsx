"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Props = {
  email: string;
  loading: boolean;
  stage: "email" | "otp" | "password";
  onSendCode: (email: string) => void;
  onVerifyCode: (otp: string) => void;
  onResetPassword: (password: string) => void;
  onBack: () => void;
};

export function PasswordRecoveryForm({ email, loading, stage, onSendCode, onVerifyCode, onResetPassword, onBack }: Props) {
  const [address, setAddress] = useState(email);
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return <motion.div key={`recovery-${stage}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
    <h2 className="text-xl font-semibold">{stage === "email" ? "Reset your password" : stage === "otp" ? "Verify your email" : "Choose a new password"}</h2>
    <p className="mt-2 text-sm text-gray-500">{stage === "email" ? "We’ll send a verification code to your registered email." : `If an eligible account exists, a code was sent to ${address}.`}</p>
    <div className="mt-5 space-y-3">
      {stage === "email" && <input type="email" autoComplete="email" placeholder="Email" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-xl border border-black/20 px-4 py-3 text-sm outline-none" />}
      {stage === "otp" && <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="6-digit code" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} className="w-full rounded-xl border border-black/20 px-4 py-3 text-sm outline-none" />}
      {stage === "password" && <>
        <input type="password" autoComplete="new-password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-black/20 px-4 py-3 text-sm outline-none" />
        <input type="password" autoComplete="new-password" placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full rounded-xl border border-black/20 px-4 py-3 text-sm outline-none" />
      </>}
      <button disabled={loading} onClick={() => stage === "email" ? onSendCode(address) : stage === "otp" ? onVerifyCode(otp) : password === confirm ? onResetPassword(password) : undefined} className="h-11 w-full rounded-xl bg-black font-semibold text-white disabled:opacity-60">
        {loading ? "Please wait…" : stage === "email" ? "Send code" : stage === "otp" ? "Verify code" : "Update password"}
      </button>
      {stage === "password" && password !== confirm && confirm.length > 0 && <p className="text-xs text-red-600">Passwords do not match.</p>}
    </div>
    <button onClick={onBack} className="mt-5 w-full text-center text-sm text-gray-500 hover:text-black">Back to login</button>
  </motion.div>;
}
