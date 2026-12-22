'use client'

import { AppDispatch } from '@/redux/store'
import { setUserData } from '@/redux/userSlice'
import api, { refreshAccessToken } from '@/lib/api'
import type { UserData } from '@/types/auth.types'
import axios from 'axios'
import { useEffect } from 'react'
import { setInMemoryAccessToken } from '@/lib/accessTokenStore'
import { useDispatch } from 'react-redux'

type CurrentUserResponse = {
  sessionId: string
  user: UserData
}

function useGetMe() {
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
          dispatch(setUserData({ ...data.user, sessionId: data.sessionId }))
        }
      } catch (error) {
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
  }, [dispatch])
}

export default useGetMe