import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { LoginPage } from '../pages/Login/LoginPage'
import { SignUpPage } from '../pages/SignUp/SignUpPage'

export const PublicRouts = () => {
  return (
    <Routes>
      <Route index path='/login' element={<LoginPage />} />
      <Route path='/register' element={<SignUpPage />} />
    </Routes>
  )
}
