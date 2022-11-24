import React, { useState } from 'react'
import classNames from 'classnames/bind'
import { QRCodeSVG } from 'qrcode.react'
import { Button, Modal } from 'antd'
import { QrCodeProps } from './type'
import styles from './QrCode.module.scss'

const cx = classNames.bind(styles)

export const QrCode = ({ path, btnType, btnSize }: QrCodeProps) => {
  const [isModalOpen, setIsModalOPen] = useState(false)
  const localPath = window.location + path

  const onModalWindowHandler = () => setIsModalOPen((prevState) => !prevState)

  return (
    <div>
      <Button onClick={onModalWindowHandler} type={btnType} htmlType='button' size={btnSize}>
        QR
      </Button>
      <Modal
        title='RQ code'
        open={isModalOpen}
        onOk={onModalWindowHandler}
        onCancel={onModalWindowHandler}
      >
        <QRCodeSVG value={localPath} path={path} className={cx('modal__qr')} />
      </Modal>
    </div>
  )
}
