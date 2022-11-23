import React from 'react'
import classNames from 'classnames/bind'
import { NewContent } from '../NewContent/NewContent'
import { ContentList } from '../ContentList/ContentList'
import { Tabs } from 'antd'
import { MainProps } from './type'
import styles from './Main.module.scss'

const cx = classNames.bind(styles)

export const Main = ({
  onCurrentPathChange,
  selectedTypeLanguage,
  onSelectedTypeLanguageChange,
}: MainProps) => {
  return (
    <div className={cx('wrapper')}>
      <Tabs
        defaultActiveKey='1'
        size='large'
        items={[
          {
            label: 'New',
            key: 'new',
            children: (
              <NewContent
                onCurrentPathChange={onCurrentPathChange}
                onSelectedTypeLanguageChange={onSelectedTypeLanguageChange}
                selectedTypeLanguage={selectedTypeLanguage}
              />
            ),
          },
          {
            label: 'List',
            key: 'list',
            children: <ContentList />,
          },
        ]}
      />
    </div>
  )
}
