import React from 'react'
import { Form } from '../Form/Form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { MAIN } from 'constants/routs'

export const Login = () => {
  const navigate = useNavigate()

  const handleLogin = (email: string, password: string) => {
    const auth = getAuth()
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        navigate(MAIN)
        toast.success('Login successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return <Form title='Login' onClick={handleLogin} />
}
