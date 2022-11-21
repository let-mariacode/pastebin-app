import React, { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import { Button, List } from 'antd'
import { onValue, ref } from 'firebase/database'
import { getAuth } from 'firebase/auth'
import { onRemoveHandler, onUrlCopyHandler } from 'utils/handlers'
import { db } from '../../firebase'
import { TextDataFromStorage } from './type'
import { DeleteOutlined } from '@ant-design/icons'
import styles from './ContentList.module.scss'

const cx = classNames.bind(styles)

export const ContentList = () => {
  const { currentUser } = getAuth()
  const [textDataList, setTextDataList] = useState<TextDataFromStorage[]>([])

  useEffect(() => {
    const reference = ref(db, `text/${currentUser?.uid}`)
    onValue(reference, (snapshot) => {
      const dataFromFirebase = snapshot.val()
      const arrayOfDataFromFirebase = dataFromFirebase && Object.values(dataFromFirebase)
      setTextDataList(arrayOfDataFromFirebase || [])
    })
  }, [])

  return (
    <div id='scrollableDiv' className={cx('wrapper')}>
      {!!textDataList.length && (
        <List
          itemLayout='horizontal'
          dataSource={textDataList}
          renderItem={({ id, created, url }) => (
            <List.Item
              actions={[
                <Button onClick={() => onUrlCopyHandler(url)} key='list-copy'>
                  Copy URL
                </Button>,
                <Button onClick={() => onRemoveHandler(url)} key='list-remove' danger>
                  <DeleteOutlined />
                </Button>,
              ]}
            >
              <div>{id}</div>
              <div>{created}</div>
            </List.Item>
          )}
        />
      )}
    </div>
  )
}
