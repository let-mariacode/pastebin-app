import React from 'react'
import classNames from 'classnames/bind'
import styles from './SignUp.module.scss'
import { SignUp } from 'components/SignUp/SignUp'
import { Link } from 'react-router-dom'
import { MAIN } from 'constants/routes'

const cx = classNames.bind(styles)

export const SignUpPage = () => (
  <div className={cx('wrapper')}>
    <h1>Registration</h1>
    <SignUp />
    <p>
      Already have an account? <Link to={MAIN}>Sign in</Link>
    </p>
  </div>
)
