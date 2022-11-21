import React, { useEffect, useId, useState } from 'react'
import classNames from 'classnames/bind'
import { Button, Form, Select, Space } from 'antd'
import Editor from 'react-simple-code-editor'
import { highlight, languages } from 'prismjs'
import { getAuth } from 'firebase/auth'
import { ref, set } from 'firebase/database'
import { toast } from 'react-toastify'
import { onRemoveHandler, onTextCopyHandler, onUrlCopyHandler } from 'utils/handlers'
import { db } from '../../firebase'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-javascript'
import 'prismjs/themes/prism.css'
import { NewContentProps } from './type'
import styles from './NewContent.module.scss'

const cx = classNames.bind(styles)

export const NewContent = ({
  setCurrentPath,
  selectedTypeLanguage,
  setsSelectedTypeLanguage,
}: NewContentProps) => {
  const id = useId()
  const [text, setText] = useState('')
  const [isUploaded, setIsUploaded] = useState(false)
  const [localPath, setLocalPath] = useState('')
  const [optionsList, setOptionsList] = useState<{ [key: string]: string }[]>([])

  const onLanguageChangeHandler = (value: string) => {
    setsSelectedTypeLanguage(value)
  }

  const onRemoveNewContentHandler = async (path: string) => {
    onRemoveHandler(path)
    setText('')
    setIsUploaded(false)
  }

  const onSaveHandler = async () => {
    const auth = getAuth()
    const path = `text/${auth.currentUser?.uid}/${new Date().getTime()}`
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
          .catch(({ message }) => toast.error(message))
      : toast.error('Please enter your text!')
  }

  const newContentUrlCopyHandler = async (path: string) => {
    onUrlCopyHandler(path)
    setCurrentPath(path)
  }

  useEffect(() => {
    const options = Object.keys(languages).map((item) => ({ value: item, label: item }))
    setOptionsList(options)
  }, [])

  return (
    <div>
      <Select
        defaultValue={selectedTypeLanguage}
        options={optionsList}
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
