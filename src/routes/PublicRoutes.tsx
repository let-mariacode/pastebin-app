import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from 'pages/Login/LoginPage'
import { SignUpPage } from 'pages/SignUp/SignUpPage'
import { MAIN, REGISTRATION } from 'constants/routes'

export const PublicRoutes = () => (
  <Routes>
    <Route path={MAIN} element={<LoginPage />} />
    <Route path={REGISTRATION} element={<SignUpPage />} />
    <Route index path='*' element={<Navigate to='/' replace />} />
  </Routes>
)
