import React, { createContext, useState, useMemo } from 'react'
import { Loader } from 'components/Loader/Loader'
import { toast } from 'react-toastify'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth'
import { catchCallback } from 'utils/callback'
import { AuthProviderProps, UserContext } from './type'

const AuthContext = createContext<UserContext | null>(null)

function AuthProvider({ children }: AuthProviderProps) {
  const auth = getAuth()
  const [user, setUser] = useState<User | null>(null)
  const [isUserLoading, seIsUserLoading] = useState<boolean>(true)

  const handleLogout = () => {
    const auth = getAuth()
    signOut(auth)
      .then(() => {
        setUser(null)
        toast.success('Sign-out successful')
      })
      .catch(catchCallback)
  }

  const handleLogin = (email: string, password: string): Promise<boolean> => {
    const auth = getAuth()
    let isSuccessful = false
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        isSuccessful = true
        toast.success('Login successful')
      })
      .catch(catchCallback)
    return Promise.resolve(isSuccessful)
  }

  const handleSignUp = async (email: string, password: string): Promise<boolean> => {
    const auth = getAuth()
    let isSuccessful = false
    await createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        isSuccessful = true
        toast.success('Register successful')
      })
      .catch(catchCallback)
    return Promise.resolve(isSuccessful)
  }

  onAuthStateChanged(auth, (user) => {
    if (user) {
      setUser(user)
    }
    seIsUserLoading(false)
  })

  const memoizedProviderValues = useMemo(
    () => ({ user, isUserLoading, handleLogout, handleLogin, handleSignUp }),
    [user],
  )

  return (
    <AuthContext.Provider value={memoizedProviderValues}>
      {isUserLoading ? <Loader /> : children}
    </AuthContext.Provider>
  )
}

export { AuthProvider, AuthContext }
