import React, { useContext } from 'react'
import classNames from 'classnames/bind'
import { Button } from 'antd'
import { withToastContainer } from 'hoc/withToastContainer'
import { PrivateRoutes } from 'routes/PrivateRoutes'
import { PublicRoutes } from 'routes/PublicRoutes'
import { AuthContext } from 'contexts/AuthContext'
import { LogoutOutlined } from '@ant-design/icons'
import 'react-toastify/dist/ReactToastify.css'
import styles from 'App.module.scss'

const cx = classNames.bind(styles)

function App() {
  const authContext = useContext(AuthContext)
  return (
    <>
      {authContext?.user ? (
        <>
          <PrivateRoutes />
          <Button onClick={authContext?.handleLogout} className={cx('logout')}>
            <LogoutOutlined /> <span>Logout</span>
          </Button>
        </>
      ) : (
        <PublicRoutes />
      )}
    </>
  )
}

export default withToastContainer(App)
