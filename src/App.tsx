import React, { useState } from 'react'
import classNames from 'classnames/bind'
import { getAuth, onAuthStateChanged, signOut, User } from 'firebase/auth'
import { PrivateRouts } from './routs/PrivateRouts'
import { PublicRouts } from './routs/PublicRouts'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Loader } from './components/Loader/Loader'
import { Button } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import styles from 'App.module.scss'

const cx = classNames.bind(styles)

function App() {
  const auth = getAuth()
  const [user, setUser] = useState<User | null>()
  const [isLoading, setIsLoading] = useState(true)

  onAuthStateChanged(auth, (user) => {
    if (user) {
      setUser(user)
    }
    setIsLoading(false)
  })

  const logoutHandler = () => {
    const auth = getAuth()
    signOut(auth)
      .then(() => {
        setUser(null)
        toast.success('Sign-out successful')
      })
      .catch(({ message }) => {
        toast.error(message)
      })
  }

  return (
    <>
      <ToastContainer position='bottom-left' />
      {isLoading ? (
        <Loader />
      ) : user ? (
        <>
          <PrivateRouts />
          <Button onClick={logoutHandler} className={cx('logout')}>
            <LogoutOutlined /> <span>Logout</span>
          </Button>
        </>
      ) : (
        <PublicRouts />
      )}
    </>
  )
}

export default App
