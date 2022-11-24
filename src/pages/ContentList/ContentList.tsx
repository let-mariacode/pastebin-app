import React, { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { QrCode } from 'components/QRCode/QRCode'
import { Button, Space, Table } from 'antd'
import { useNavigate } from 'react-router-dom'
import { onValue, ref } from 'firebase/database'
import { getAuth } from 'firebase/auth'
import { onRemoveHandler, onUrlCopyHandler } from 'utils/handlers'
import { db } from '../../firebase'
import { TextDataFromStorage } from './type'
import { DeleteOutlined } from '@ant-design/icons'
import styles from './ContentList.module.scss'

const { Column } = Table

const cx = classNames.bind(styles)

export const ContentList = () => {
  const navigate = useNavigate()
  const { currentUser } = getAuth()
  const [textDataList, setTextDataList] = useState<TextDataFromStorage[]>([])

  useEffect(() => {
    const reference = ref(db, currentUser?.uid)
    onValue(reference, (snapshot) => {
      const dataFromFirebase = snapshot.val()
      const arrayOfDataFromFirebase = dataFromFirebase && Object.values(dataFromFirebase)
      setTextDataList(arrayOfDataFromFirebase || [])
    })
  }, [])

  return (
    <div className={cx('wrapper')}>
      {!!textDataList.length && (
        <Table dataSource={textDataList} rowKey={({ id }) => id}>
          <Column
            title='Key'
            dataIndex='key'
            render={(_: unknown, { id }: TextDataFromStorage) => (
              <Space key={id} size='middle'>
                <span>{id}</span>
              </Space>
            )}
          />
          <Column
            title='Created'
            dataIndex='created'
            render={(_: unknown, { id, created }: TextDataFromStorage) => (
              <Space key={id} size='middle'>
                <span>{created}</span>
              </Space>
            )}
          />
          <Column
            title='Action'
            dataIndex='action'
            render={(_: unknown, { id, url }: TextDataFromStorage) => (
              <Space key={id} size='middle'>
                <Button onClick={() => onUrlCopyHandler(url)}>Copy URL</Button>
                <Button onClick={() => navigate(`/${url}`)}>Edit</Button>
                <QrCode path={url} />
                <Button onClick={() => onRemoveHandler(url)} danger>
                  <DeleteOutlined />
                </Button>
              </Space>
            )}
          />
        </Table>
      )}
    </div>
  )
}
