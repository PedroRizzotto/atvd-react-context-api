import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context'
import {
  clearAuthSession,
  loadAuthSession,
  saveAuthSession,
} from '../services/authStorage'

function getInitialAuthState() {
  const persistedSession = loadAuthSession()

  if (!persistedSession) {
    return {
      isAuthenticated: false,
      user: null,
    }
  }

  return {
    isAuthenticated: true,
    user: persistedSession.user,
  }
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getInitialAuthState)

  const login = ({ username }) => {
    const nextState = {
      isAuthenticated: true,
      user: {
        username,
      },
    }

    setAuthState(nextState)
    saveAuthSession(nextState)
  }

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
    })

    clearAuthSession()
  }

  const value = useMemo(
    () => ({
      ...authState,
      login,
      logout,
    }),
    [authState],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
