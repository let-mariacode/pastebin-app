import React, { useId, useMemo, useState } from 'react'
import classNames from 'classnames/bind'
import { QrCode } from 'components/QRCode/QRCode'
import { Button, Form, Select, Space } from 'antd'
import Editor from 'react-simple-code-editor'
import { highlight, languages } from 'prismjs'
import { getAuth } from 'firebase/auth'
import { ref, set } from 'firebase/database'
import { toast } from 'react-toastify'
import { catchCallback } from 'utils/callback'
import { onRemoveHandler, onTextCopyHandler, onUrlCopyHandler } from 'utils/handlers'
import { db } from '../../firebase'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-javascript'
import 'prismjs/themes/prism.css'
import { NewContentProps } from './type'
import styles from './NewContent.module.scss'

const cx = classNames.bind(styles)

export const NewContent = ({
  onCurrentPathChange,
  selectedTypeLanguage,
  onSelectedTypeLanguageChange,
}: NewContentProps) => {
  const id = useId()
  const [text, setText] = useState('')
  const [isUploaded, setIsUploaded] = useState(false)
  const [localPath, setLocalPath] = useState('')
  const qrCodePath = window.location + localPath

  const memoizedOptionsList = useMemo(
    () => Object.keys(languages).map((language) => ({ value: language, label: language })),
    [],
  )

  const onLanguageChangeHandler = (value: string) => {
    onSelectedTypeLanguageChange(value)
  }

  const onRemoveNewContentHandler = async (path: string) => {
    onRemoveHandler(path)
    setText('')
    setIsUploaded(false)
  }

  const onSaveHandler = async () => {
    const auth = getAuth()
    const path = `${auth.currentUser?.uid}/${new Date().getTime()}`
    const reference = ref(db, path)
    text.length
      ? await set(reference, {
          text,
          selectedTypeLanguage,
          created: new Date().toLocaleString(),
          id: `${id}${text.slice(0, 8)}...`,
          url: path,
        })
          .then(() => {
            toast.success('Upload success')
            setLocalPath(path)
            setIsUploaded(true)
          })
          .catch(catchCallback)
      : toast.error('Please enter your text!')
  }

  const newContentUrlCopyHandler = async (path: string) => {
    onUrlCopyHandler(path)
    onCurrentPathChange(path)
  }

  return (
    <div>
      <Select
        defaultValue={selectedTypeLanguage}
        options={memoizedOptionsList}
        onChange={onLanguageChangeHandler}
        className={cx('select')}
      />
      <div>
        {isUploaded && (
          <Space className={cx('btn__group')} direction='vertical'>
            <Space wrap>
              <Button onClick={() => onTextCopyHandler(text)} type='primary' size='large'>
                Copy Text
              </Button>
              <Button
                onClick={() => newContentUrlCopyHandler(localPath)}
                type='primary'
                htmlType='button'
                size='large'
              >
                Copy URL
              </Button>
              <QrCode path={qrCodePath} btnSize='large' btnType='primary' />
              <Button
                onClick={() => onRemoveNewContentHandler(localPath)}
                type='primary'
                danger
                size='large'
              >
                Remove
              </Button>
            </Space>
          </Space>
        )}
      </div>
      <Form>
        <Form.Item>
          <Editor
            className={cx('textarea__editor')}
            value={text}
            defaultValue={selectedTypeLanguage}
            tabSize={4}
            padding={10}
            onValueChange={(code) => setText(code)}
            highlight={(code) =>
              highlight(code, languages[selectedTypeLanguage], selectedTypeLanguage)
            }
          />
        </Form.Item>
        <Form.Item>
          <Button
            onClick={onSaveHandler}
            type='primary'
            htmlType='submit'
            size='large'
            disabled={isUploaded}
          >
            Save
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
