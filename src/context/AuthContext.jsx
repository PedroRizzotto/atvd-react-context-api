import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    user: null,
  })

  const login = ({ username }) => {
    setAuthState({
      isAuthenticated: true,
      user: { username },
    })
  }

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
    })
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
