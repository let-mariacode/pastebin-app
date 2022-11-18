import React from 'react'
import { Form } from './Form/Form'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const navigate = useNavigate()

  const handleLogin = (email: string, password: string) => {
    const auth = getAuth()
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        navigate('/')
        toast.success('Login successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return <Form title='Login' onClick={handleLogin} />
}
