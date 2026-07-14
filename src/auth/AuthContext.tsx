import React, {createContext, useContext, useEffect, useState} from 'react'

export type Role = 'admin' | 'staff' | 'student'

export type AuthUser = {
  id: string
  name: string
  role: Role
}

type AuthContextValue = {
  user: AuthUser | null
  login: (name: string, role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = 'eduadmin:auth'

export const AuthProvider: React.FC<React.PropsWithChildren<{}>> = ({children}) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) as AuthUser : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  function login(name: string, role: Role) {
    const newUser: AuthUser = { id: Date.now().toString(), name, role }
    setUser(newUser)
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
