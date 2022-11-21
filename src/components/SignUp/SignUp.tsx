import React from 'react'
import { Form } from '../Form/Form'
import { useNavigate } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'
import { MAIN } from '../../constants/routs'

export const SignUp = () => {
  const navigate = useNavigate()
  const handleSignUp = (email: string, password: string) => {
    const auth = getAuth()
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        navigate(MAIN)
        toast.success('Register successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return <Form title='Register' onClick={handleSignUp} />
}
