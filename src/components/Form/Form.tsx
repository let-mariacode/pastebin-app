import React, { ChangeEvent, useState } from 'react'
import classNames from 'classnames/bind'
import { Button, Form as AntForm, Input } from 'antd'
import styles from './Form.module.scss'

const cx = classNames.bind(styles)

interface FormProps {
  title: string
  onClick: (email: string, password: string) => void
}

export const Form = ({ title, onClick }: FormProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onEmailHandler = (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)

  const onPasswordHandler = (e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)

  return (
    <AntForm className={cx('form')} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
      <AntForm.Item
        label='Email'
        name='username'
        className={cx('form__item')}
        rules={[
          {
            required: true,
            message: 'Please input your email!',
          },
        ]}
      >
        <Input value={email} onChange={onEmailHandler} className={cx('form__input')} />
      </AntForm.Item>
      <AntForm.Item
        label='Password'
        name='password'
        className={cx('form__item')}
        rules={[
          {
            required: true,
            message: 'Please input your password!',
          },
        ]}
      >
        <Input.Password
          value={password}
          onChange={onPasswordHandler}
          className={cx('form__input')}
        />
      </AntForm.Item>
      <AntForm.Item>
        <Button
          onClick={() => onClick(email, password)}
          type='primary'
          htmlType='submit'
          size='large'
        >
          {title}
        </Button>
      </AntForm.Item>
    </AntForm>
  )
}
