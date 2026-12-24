import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { UserData } from "@/types/auth.types";

export type { UserData };

interface UserState {
  userData: UserData | null;
  isAuthenticated: boolean;
  isAuthInitialized: boolean;
  isAuthRestoreFailed: boolean;
}

const initialState: UserState = {
  userData: null,
  isAuthenticated: false,
  isAuthInitialized: false,
  isAuthRestoreFailed: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData(state, action: PayloadAction<UserData | null>) {
      state.userData = action.payload;
      if (!action.payload) {
        state.isAuthenticated = false;
      }
    },
    setIsAuthenticated(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
    },
    setAuthInitialized(state, action: PayloadAction<boolean>) {
      state.isAuthInitialized = action.payload;
    },
    setAuthRestoreFailed(state, action: PayloadAction<boolean>) {
      state.isAuthRestoreFailed = action.payload;
    },
    clearUserData(state) {
      state.userData = null;
      state.isAuthenticated = false;
      state.isAuthRestoreFailed = false;
    },
  },
});

export const {
  setUserData,
  setIsAuthenticated,
  setAuthInitialized,
  setAuthRestoreFailed,
  clearUserData,
} = userSlice.actions;
export default userSlice.reducer;
