import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Main } from 'pages/Main/Main'
import { ContentPage } from 'pages/Content/ContentPage'
import { DEFAULT_LANGUAGE_TYPE } from 'constants/editor-cofig'
import { CONTENT, MAIN } from 'constants/routs'
import { NotFound } from 'pages/NotFound/NotFound'

export const PrivateRouts = () => {
  const [currentPath, setCurrentPath] = useState('')
  const [selectedTypeLanguage, setSelectedTypeLanguage] = useState(DEFAULT_LANGUAGE_TYPE)

  return (
    <Routes>
      <Route
        index
        path={MAIN}
        element={
          <Main
            setCurrentPath={setCurrentPath}
            selectedTypeLanguage={selectedTypeLanguage}
            setSelectedTypeLanguage={setSelectedTypeLanguage}
          />
        }
      />
      <Route index path={CONTENT} element={<ContentPage path={currentPath} />} />
      <Route index path='*' element={<NotFound />} />
    </Routes>
  )
}
