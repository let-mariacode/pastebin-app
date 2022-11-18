import React from 'react'
import classNames from 'classnames/bind'
import styles from './SignUp.module.scss'
import { SignUp } from '../../components/SignUp'
import { Link } from 'react-router-dom'

const cx = classNames.bind(styles)

export const SignUpPage = () => {
  return (
    <div className={cx('wrapper')}>
      <h1>Register</h1>
      <SignUp />
      <p>
        Already have an account? <Link to='/login'>Sign in</Link>
      </p>
    </div>
  )
}
