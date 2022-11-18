import React, { useEffect, useState } from 'react'
import Editor from 'react-simple-code-editor'
import classNames from 'classnames/bind'
import { Button, Select } from 'antd'
import { highlight, languages } from 'prismjs'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-javascript'
import 'prismjs/themes/prism.css'
import styles from './Main.module.scss'

const cx = classNames.bind(styles)

export const Main = () => {
  const [text, setText] = useState('')
  const [selectedTypeLanguage, setsSelectedTypeLanguage] = useState('plaintext')
  const [optionsList, setOptionsList] = useState<{ [key: string]: string }[]>([])

  const onLanguageChangeHandler = (value: string) => {
    setsSelectedTypeLanguage(value)
  }

  useEffect(() => {
    const options = Object.keys(languages).map((item) => ({ value: item, label: item }))
    setOptionsList(options)
  }, [])
  console.log(languages[selectedTypeLanguage], selectedTypeLanguage)
  return (
    <div className={cx('wrapper')}>
      <h1>Main</h1>
      <Select style={{ width: 120 }} options={optionsList} onChange={onLanguageChangeHandler} />
      <div className={cx('textarea__editor')}>
        <Editor
          value={text}
          tabSize={4}
          onValueChange={(code) => setText(code)}
          highlight={(code) =>
            highlight(code, languages[selectedTypeLanguage], selectedTypeLanguage)
          }
          style={{
            height: '30vh',
            paddingLeft: '10px',
          }}
        />
      </div>
      <Button onClick={() => console} type='primary' htmlType='submit' size='large'>
        Save
      </Button>
    </div>
  )
}
