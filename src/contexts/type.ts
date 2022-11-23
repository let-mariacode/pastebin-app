import { ReactNode } from 'react'
import { User } from 'firebase/auth'

export interface AuthProviderProps {
  children?: ReactNode
}

export interface UserContext {
  user: User | null
  isUserLoading: boolean
  handleLogout: () => void
  handleLogin: (email: string, password: string) => Promise<boolean>
  handleSignUp: (email: string, password: string) => Promise<boolean>
}
