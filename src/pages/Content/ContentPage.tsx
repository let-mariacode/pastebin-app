import React, { useEffect, useState } from 'react'
import classNames from 'classnames/bind'
import Editor from 'react-simple-code-editor'
import { useNavigate, useParams } from 'react-router-dom'
import { ref, onValue } from 'firebase/database'
import { highlight, languages } from 'prismjs'
import { db } from '../../firebase'
import { DEFAULT_LANGUAGE_TYPE } from 'constants/editor-cofig'
import { ContentPageProps, TextData } from './type'
import { NotFound } from '../NotFound/NotFound'
import { Button } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { MAIN } from 'constants/routs'
import styles from './ContentPage.module.scss'

const cx = classNames.bind(styles)

export const ContentPage = ({ path }: ContentPageProps) => {
  const navigate = useNavigate()
  const { type, userId, id } = useParams()
  const pathFromParams = `${type}/${userId}/${id}`
  const [textData, setTextData] = useState<TextData>({
    text: '',
    selectedTypeLanguage: DEFAULT_LANGUAGE_TYPE,
  })

  const onEditorHandler = (code: string) =>
    setTextData((prevState) => ({
      ...prevState,
      text: code,
    }))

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
        <Editor
          value={textData?.text}
          readOnly
          disabled
          onValueChange={(code) => onEditorHandler(code)}
          highlight={(code) =>
            highlight(
              code,
              languages[textData?.selectedTypeLanguage],
              textData?.selectedTypeLanguage,
            )
          }
        />
      ) : (
        <NotFound />
      )}
    </div>
  )
}
