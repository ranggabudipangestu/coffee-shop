import { useEffect } from 'react'
import styles from './Notification.module.css'

export default function Notification({ notice, onDismiss }) {
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(onDismiss, 4000)
    return () => clearTimeout(timer)
  }, [notice, onDismiss])

  return (
    <div className={notice ? styles.toast : undefined}>
      <div role="status">{notice && <span key={notice.id}>{notice.message}</span>}</div>
      {notice && <button aria-label="Dismiss notification" onClick={onDismiss}>×</button>}
    </div>
  )
}
