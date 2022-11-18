import React, { useState } from 'react'
import './App.css'
import { getAuth, onAuthStateChanged, User } from 'firebase/auth'
import { PrivateRouts } from './routs/PrivateRouts'
import { PublicRouts } from './routs/PublicRouts'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  const auth = getAuth()
  const [user, setUser] = useState<User | null>()

  onAuthStateChanged(auth, (user) => {
    if (user) {
      setUser(user)
    }
  })

  return (
    <>
      <ToastContainer position='bottom-left' />
      {user ? (
        <>
          <PrivateRouts />
        </>
      ) : (
        <>
          <PublicRouts />
        </>
      )}
    </>
  )
}

export default App
