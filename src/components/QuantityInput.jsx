import { useState } from 'react'
import styles from './QuantityInput.module.css'

export default function QuantityInput({ name, value, onChange }) {
  const [draft, setDraft] = useState(null)

  function edit(text) {
    setDraft(text)
    const next = Number(text)
    if (/^\d+$/.test(text) && Number.isSafeInteger(next) && next > 0) {
      onChange(next)
    }
  }

  return (
    <div className={styles.stepper}>
      <button aria-label={`Decrease quantity of ${name}`} disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <input aria-label={`Quantity of ${name}`} type="text" inputMode="numeric"
        value={draft ?? value} onChange={event => edit(event.target.value)}
        onBlur={() => setDraft(null)} onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }} />
      <button aria-label={`Increase quantity of ${name}`} disabled={value >= Number.MAX_SAFE_INTEGER} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
