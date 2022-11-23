export interface FormProps {
  title: string
  onSubmit?: (email: string, password: string) => Promise<boolean>
}

export interface FinishCallbackParams {
  email: string
  password: string
}
