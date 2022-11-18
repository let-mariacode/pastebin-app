import React from 'react'
import { Login } from 'components/Login'
import classNames from 'classnames/bind'
import styles from './LoginPage.module.scss'
import { Link } from 'react-router-dom'

const cx = classNames.bind(styles)

export const LoginPage = () => {
  return (
    <div className={cx('wrapper')}>
      <h1>Login</h1>
      <Login />
      <p>
        Or <Link to='/register'>register</Link>
      </p>
    </div>
  )
}
