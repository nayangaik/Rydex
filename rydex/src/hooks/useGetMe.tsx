'use client'

import { AppDispatch } from '@/redux/store'
import {
  setAuthInitialized,
  setAuthRestoreFailed,
  setIsAuthenticated,
  setUserData,
} from '@/redux/userSlice'
import api, { refreshAccessToken } from '@/lib/api'
import type { UserRole } from '@/types/auth.types'
import { useEffect } from 'react'
import { setInMemoryAccessToken } from '@/lib/accessTokenStore'
import { useDispatch } from 'react-redux'
import { normalizeApiError } from '@/lib/apiError'
import { useToast } from '@/contexts/ToastContext'

type CurrentUserResponse = {
  sessionId: string
  user: {
    userId: string
    name?: string
    email?: string
    role: UserRole
  }
}

function useGetMe(onSignInRequired: () => void) {
  const dispatch = useDispatch<AppDispatch>()
  const { toast } = useToast()
  const isGoogleOAuthReturn =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('google_oauth') === '1'

  useEffect(() => {
    let cancelled = false

    if (isGoogleOAuthReturn) {
      dispatch(setAuthRestoreFailed(false))
      dispatch(setAuthInitialized(true))
      return () => {
        cancelled = true
      }
    }

    const fetchUser = async () => {
      try {
        // The browser sends the HttpOnly refresh cookie; JavaScript never reads it.
        const accessToken = await refreshAccessToken()

        if (!accessToken) {
          if (!cancelled) {
            dispatch(setUserData(null))
            dispatch(setAuthRestoreFailed(false))
            onSignInRequired()
          }
          return
        }

        const { data } = await api.get<CurrentUserResponse>('/api/auth/me', {
          errorHandling: "silent",
        })

        if (!cancelled) {
          dispatch(setUserData({
            userId: data.user.userId,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
            sessionId: data.sessionId,
            accessToken,
          }))
          dispatch(setIsAuthenticated(true))
          dispatch(setAuthRestoreFailed(false))
        }
      } catch (error: unknown) {
        const apiError = normalizeApiError(error)
        if (!cancelled && apiError.kind === "auth") {
          setInMemoryAccessToken(null)
          dispatch(setUserData(null))
          dispatch(setIsAuthenticated(false))
          dispatch(setAuthRestoreFailed(false))
          onSignInRequired()
        } else if (!cancelled) {
          dispatch(setAuthRestoreFailed(true))
          if (apiError.kind === "network" || apiError.kind === "server") {
            console.error("Session restoration request failed.", {
              kind: apiError.kind,
              status: apiError.status,
              code: apiError.code,
            })
          }
          toast.error(apiError.message)
        }
      } finally {
        if (!cancelled) dispatch(setAuthInitialized(true))
      }
    }

    void fetchUser()

    return () => {
      cancelled = true
    }
  }, [dispatch, isGoogleOAuthReturn, onSignInRequired, toast])
}

export default useGetMe