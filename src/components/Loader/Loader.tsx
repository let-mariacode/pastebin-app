import React from 'react'
import { Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'
import classNames from 'classnames/bind'
import styles from './Loader.module.scss'

const cx = classNames.bind(styles)

export const Loader = () => {
  const antIcon = <LoadingOutlined style={{ fontSize: 48 }} spin />
  return (
    <div className={cx('wrapper')}>
      <Spin indicator={antIcon} />
    </div>
  )
}
