import { ref, remove, update } from 'firebase/database'
import { toast } from 'react-toastify'
import { db } from '../firebase'

export const onRemoveHandler = (path: string) => {
  const reference = ref(db, path)
  remove(reference)
    .then(() => {
      toast.success('Removed!')
    })
    .catch(({ message }) => toast.error(message))
}

export const onUrlCopyHandler = (path: string) => {
  const localPath = `${process.env.REACT_APP_LOCAL_URL}/content/${path}`
  navigator.clipboard
    .writeText(localPath)
    .then(() => {
      toast.success('Copied!')
    })
    .catch(({ message }) => toast.error(message))
}

export const onTextCopyHandler = (text: string) => {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      toast.success('Copied!')
    })
    .catch(({ message }) => toast.error(message))
}

export const onSaveHandler = async (path: string, text: string) => {
  const reference = ref(db, path)
  await update(reference, {
    text,
  })
    .then(() => {
      toast.success('Upload success')
    })
    .catch(({ message }) => toast.error(message))
}
