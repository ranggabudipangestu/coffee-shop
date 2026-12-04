import { useEffect, useRef } from 'react'
import styles from './ConfirmationDialog.module.css'

export default function ConfirmationDialog({ title, children, action, onCancel, onConfirm }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog className={styles.dialog} ref={ref} aria-labelledby="dialog-title" aria-describedby="dialog-description"
      onCancel={event => { event.preventDefault(); onCancel() }}>
      <h2 id="dialog-title">{title}</h2>
      <p id="dialog-description">{children}</p>
      <div className={styles.actions}><button autoFocus onClick={onCancel}>Cancel</button>
        <button className="primary" onClick={onConfirm}>{action}</button></div>
    </dialog>
  )
}
