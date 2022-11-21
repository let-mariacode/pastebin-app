import React, { useEffect, useState } from 'react'
import Editor from 'react-simple-code-editor'
import { useParams } from 'react-router-dom'
import { ref, onValue } from 'firebase/database'
import { highlight, languages } from 'prismjs'
import { db } from '../../firebase'
import { DEFAULT_LANGUAGE_TYPE } from 'constants/editor-cofig'
import { ContentPageProps, TextData } from './type'
import { NotFound } from '../NotFound/NotFound'

export const ContentPage = ({ path }: ContentPageProps) => {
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

  useEffect(() => {
    const reference = ref(db, path || pathFromParams)
    onValue(reference, (snapshot) => {
      const dataFromFirebase = snapshot.val()
      setTextData(dataFromFirebase)
    })
  }, [path])

  return (
    <div>
      {textData ? (
        <Editor
          value={textData?.text}
          readOnly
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
