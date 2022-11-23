import React, { ComponentType, FC } from 'react'
import { ToastContainer } from 'react-toastify'

export const withToastContainer =
  <P extends object>(Component: ComponentType<P>): FC<P> =>
  (props) => {
    return (
      <>
        <ToastContainer position='bottom-left' />
        <Component {...props} />
      </>
    )
  }
