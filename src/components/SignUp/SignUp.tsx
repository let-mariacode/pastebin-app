import React, { useContext } from 'react'
import { AuthorizationForm } from '../AuthorizationForm/AuthorizationForm'
import { AuthContext } from 'contexts/AuthContext'

export const SignUp = () => {
  const authContext = useContext(AuthContext)

  return <AuthorizationForm title='Registration' onSubmit={authContext?.handleSignUp} />
}
