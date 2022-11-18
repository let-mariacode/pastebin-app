import React from 'react'
import { Form } from './Form/Form'
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'

export const SignUp = () => {
  const handleSignUp = (email: string, password: string) => {
    const auth = getAuth()
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast.success('Register successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return <Form title='Register' onClick={handleSignUp} />
}
