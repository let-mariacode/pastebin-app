import React from 'react'
import { Form } from './Form/Form'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'

export const Login = () => {
  const handleLogin = (email: string, password: string) => {
    const auth = getAuth()
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast.success('Login successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return <Form title='Login' onClick={handleLogin} />
}
