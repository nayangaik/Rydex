'use client'

import { AppDispatch } from '@/redux/store'
import { setUserData } from '@/redux/userSlice'
import api, { refreshAccessToken, RefreshTokenMissingError } from '@/lib/api'
import type { UserRole } from '@/types/auth.types'
import axios from 'axios'
import { useEffect } from 'react'
import { setInMemoryAccessToken } from '@/lib/accessTokenStore'
import { useDispatch } from 'react-redux'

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

  useEffect(() => {
    let cancelled = false

    const fetchUser = async () => {
      try {
        // The browser sends the HttpOnly refresh cookie; JavaScript never reads it.
        const accessToken = await refreshAccessToken()

        if (!accessToken) {
          if (!cancelled) dispatch(setUserData(null))
          return
        }

        const { data } = await api.get<CurrentUserResponse>('/api/auth/me')

        if (!cancelled) {
          dispatch(setUserData({
            userId: data.user.userId,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
            sessionId: data.sessionId,
            accessToken,
          }))
        }
      } catch (error) {
        if (error instanceof RefreshTokenMissingError) {
          if (!cancelled) {
            dispatch(setUserData(null))
            onSignInRequired()
          }
          return
        }

        console.error('Failed to restore the current user session:', error)
        if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0) && !cancelled) {
          setInMemoryAccessToken(null)
          dispatch(setUserData(null))
        }
      }
    }

    void fetchUser()

    return () => {
      cancelled = true
    }
  }, [dispatch, onSignInRequired])
}

export default useGetMe