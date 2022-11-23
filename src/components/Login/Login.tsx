import React, { useContext } from 'react'
import { AuthorizationForm } from '../AuthorizationForm/AuthorizationForm'
import { AuthContext } from 'contexts/AuthContext'

export const Login = () => {
  const authContext = useContext(AuthContext)

  return <AuthorizationForm title='Login' onSubmit={authContext?.handleLogin} />
}
