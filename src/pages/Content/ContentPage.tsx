import React, { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import Editor from 'react-simple-code-editor'
import { NotFound } from '../NotFound/NotFound'
import { Button, Form } from 'antd'
import { useNavigate, useParams } from 'react-router-dom'
import { ref, onValue } from 'firebase/database'
import { highlight, languages } from 'prismjs'
import { getAuth } from 'firebase/auth'
import { onSaveHandler } from 'utils/handlers'
import { db } from '../../firebase'
import { DEFAULT_LANGUAGE_TYPE } from 'constants/editorCofig'
import { ContentPageProps, TextData } from './type'
import { MAIN } from 'constants/routes'
import { ArrowLeftOutlined } from '@ant-design/icons'
import styles from './ContentPage.module.scss'

const cx = classNames.bind(styles)

export const ContentPage = ({ path }: ContentPageProps) => {
  const navigate = useNavigate()
  const { currentUser } = getAuth()
  const { type, userId, id } = useParams()
  const isCreator = currentUser?.uid === userId
  const pathFromParams = `${type}/${userId}/${id}`
  const [textData, setTextData] = useState<TextData>({
    text: '',
    selectedTypeLanguage: DEFAULT_LANGUAGE_TYPE,
  })

  const onEditorHandler = (code: string) => {
    setTextData((prevState) => ({
      ...prevState,
      text: code,
    }))
  }

  const backBtnHandler = () => navigate(MAIN)

  useEffect(() => {
    const reference = ref(db, path || pathFromParams)
    onValue(reference, (snapshot) => {
      const dataFromFirebase = snapshot.val()
      setTextData(dataFromFirebase)
    })
  }, [path])

  return (
    <div className={cx('wrapper')}>
      <Button onClick={backBtnHandler} className={cx('back__arrow')}>
        <ArrowLeftOutlined />
      </Button>
      <h2>{textData?.selectedTypeLanguage} content:</h2>
      {textData ? (
        <Form>
          <Form.Item>
            <Editor
              autoFocus={isCreator}
              value={textData?.text}
              readOnly={!isCreator}
              disabled={!isCreator}
              onValueChange={(code) => onEditorHandler(code)}
              highlight={(code) =>
                highlight(
                  code,
                  languages[textData?.selectedTypeLanguage],
                  textData?.selectedTypeLanguage,
                )
              }
            />
          </Form.Item>
          <Form.Item>
            {isCreator && (
              <Button
                className={cx('wrapper__btn')}
                onClick={() => onSaveHandler(path || pathFromParams, textData?.text)}
                type='primary'
                htmlType='submit'
                size='large'
              >
                Save
              </Button>
            )}
          </Form.Item>
        </Form>
      ) : (
        <NotFound />
      )}
    </div>
  )
}
