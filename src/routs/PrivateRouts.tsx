import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Main } from '../pages/Main/Main'

export const PrivateRouts = () => {
  return (
    <Routes>
      <Route index path='/' element={<Main />} />
    </Routes>
  )
}
