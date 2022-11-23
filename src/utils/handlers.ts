import { ref, remove, update } from 'firebase/database'
import { toast } from 'react-toastify'
import { catchCallback } from './callback'
import { db } from '../firebase'

export const onRemoveHandler = (path: string) => {
  const reference = ref(db, path)
  remove(reference)
    .then(() => {
      toast.success('Removed!')
    })
    .catch(catchCallback)
}

export const onUrlCopyHandler = (path: string) => {
  const localPath = `${window.location}content/${path}`
  navigator.clipboard
    .writeText(localPath)
    .then(() => {
      toast.success('Copied!')
    })
    .catch(catchCallback)
}

export const onTextCopyHandler = (text: string) => {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      toast.success('Copied!')
    })
    .catch(catchCallback)
}

export const onSaveHandler = async (path: string, text: string) => {
  const reference = ref(db, path)
  await update(reference, {
    text,
  })
    .then(() => {
      toast.success('Upload success')
    })
    .catch(catchCallback)
}
