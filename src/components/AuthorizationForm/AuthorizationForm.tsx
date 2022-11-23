import React from 'react'
import classNames from 'classnames/bind'
import { useNavigate } from 'react-router-dom'
import { Button, Form as AntForm, Input } from 'antd'
import { MAIN } from 'constants/routes'
import { FinishCallbackParams, FormProps } from './type'
import styles from './AuthorizationForm.module.scss'

const cx = classNames.bind(styles)

export const AuthorizationForm = ({ title, onSubmit }: FormProps) => {
  const navigate = useNavigate()

  const onFinish = ({ email, password }: FinishCallbackParams) => {
    onSubmit && onSubmit(email, password).then((response) => response && navigate(MAIN))
  }

  return (
    <AntForm
      initialValues={{ remember: true }}
      onFinish={onFinish}
      className={cx('form')}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
    >
      <AntForm.Item
        label='Email'
        name='email'
        className={cx('form__item')}
        rules={[
          {
            required: true,
            message: 'Please input your email!',
          },
        ]}
      >
        <Input className={cx('form__input')} />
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
        <Input.Password className={cx('form__input')} />
      </AntForm.Item>
      <Button type='primary' htmlType='submit' size='large' className={cx('form__btn')}>
        {title}
      </Button>
    </AntForm>
  )
}
