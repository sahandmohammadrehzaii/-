'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

export type AuthUser = {
  id: number
  name: string
  email: string
  createdAt?: string
  profileImageUrl?: string | null
}

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  refreshUser: () => Promise<AuthUser | null>
  logout: () => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<SignupResult>
}

type SignupResult = {
  success: boolean
  error?: string
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      })

      const data = await res.json().catch(() => null)

      if (!res.ok || !data?.success || !data?.user) {
        setUser(null)
        return null
      }

      const normalizedUser: AuthUser = {
        id: Number(data.user.id),
        name: String(data.user.name ?? ''),
        email: String(data.user.email ?? ''),
        createdAt: data.user.createdAt ?? undefined,
        profileImageUrl: data.user.profileImageUrl ?? null,
      }

      setUser(normalizedUser)
      return normalizedUser
    } catch (error) {
      console.error('[AUTH_CONTEXT_REFRESH_USER]', error)
      setUser(null)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
    } catch (error) {
      console.error('[AUTH_CONTEXT_LOGOUT]', error)
    } finally {
      setUser(null)
    }
  }, [])

  const signup = useCallback(
    async (name: string, email: string, password: string): Promise<SignupResult> => {
      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({ name, email, password }),
        })

        const data = await res.json().catch(() => null)

        if (!res.ok || !data?.success) {
          return {
            success: false,
            error: data?.error ?? 'Signup failed.',
          }
        }

        await refreshUser()

        return { success: true }
      } catch (error) {
        console.error('[AUTH_CONTEXT_SIGNUP]', error)
        return {
          success: false,
          error: 'Signup failed.',
        }
      }
    },
    [refreshUser]
  )

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const value = useMemo(
    () => ({
      user,
      loading,
      refreshUser,
      logout,
      signup,
    }),
    [user, loading, refreshUser, logout, signup]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
