import { toast } from 'react-toastify'

interface CatchCallbackParam {
  message: string
}

export const catchCallback = ({ message }: CatchCallbackParam) => toast.error(message)
