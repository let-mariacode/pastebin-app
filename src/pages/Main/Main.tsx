import React from 'react'
import classNames from 'classnames/bind'
import { NewContent } from '../NewContent/NewContent'
import { ContentList } from '../ContentList/ContentList'
import { Tabs } from 'antd'
import { MainProps } from './type'
import styles from './Main.module.scss'

const cx = classNames.bind(styles)

export const Main = ({
  setCurrentPath,
  selectedTypeLanguage,
  setSelectedTypeLanguage,
}: MainProps) => {
  const TABS = [
    {
      label: 'New',
      children: (
        <NewContent
          setCurrentPath={setCurrentPath}
          setsSelectedTypeLanguage={setSelectedTypeLanguage}
          selectedTypeLanguage={selectedTypeLanguage}
        />
      ),
    },
    {
      label: 'List',
      children: <ContentList />,
    },
  ]

  return (
    <div className={cx('wrapper')}>
      <Tabs
        defaultActiveKey='1'
        size='large'
        items={TABS.map(({ label, children }) => {
          return {
            label,
            key: label,
            children,
          }
        })}
      />
    </div>
  )
}
