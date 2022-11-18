import React from 'react'
import './App.css'
import { getAuth } from 'firebase/auth'
import { PrivateRouts } from './routs/PrivateRouts'
import { PublicRouts } from './routs/PublicRouts'

function App() {
  const { currentUser } = getAuth()
  return <>{currentUser ? <PrivateRouts /> : <PublicRouts />}</>
}

export default App
