import React from 'react'
import classNames from 'classnames/bind'
import { Login } from 'components/Login/Login'
import { Link } from 'react-router-dom'
import { REGISTRATION } from 'constants/routes'
import styles from './LoginPage.module.scss'

const cx = classNames.bind(styles)

export const LoginPage = () => (
  <div className={cx('wrapper')}>
    <h1>Login</h1>
    <Login />
    <p>
      Or <Link to={REGISTRATION}>register</Link>
    </p>
  </div>
)
