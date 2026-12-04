import { useState } from 'react'
import { Link } from 'react-router'
import ConfirmationDialog from './ConfirmationDialog'
import QuantityInput from './QuantityInput'
import { money } from '../products'
import styles from './Cart.module.css'

export default function Cart({ items, count, total, onChange, onRemove, onCheckout }) {
  const [dialog, setDialog] = useState(null)

  function confirm() {
    if (dialog.product) onRemove(dialog.product)
    else onCheckout()
    setDialog(null)
  }

  return (
    <section className={styles.page} aria-label="Shopping cart">
      <Link className={styles.backLink} to="/">← Continue shopping</Link>
      <h1>Your cart</h1>
      <div className={styles.cart}>
      {items.length === 0 ? <p>Your cart is empty.</p> : <>
        <ul>{items.map(({ product, quantity }) => (
          <li key={product.id}>
            <div className={styles.row}><strong>{product.name}</strong><strong>{money(product.price * quantity)}</strong></div>
            <div className={styles.row}><QuantityInput name={product.name + ' in cart'} value={quantity} onChange={value => onChange(product.id, value)} />
              <button className="link" aria-label={`Remove ${product.name}`} onClick={() => setDialog({ product })}>Remove</button>
            </div>
          </li>
        ))}</ul>
        <div className={styles.row}><strong>Total · {count} {count === 1 ? 'item' : 'items'}</strong><strong>{money(total)}</strong></div>
        <button className={`primary ${styles.checkout}`} onClick={() => setDialog({})}>Checkout</button>
      </>}
      </div>
      {dialog && <ConfirmationDialog title={dialog.product ? 'Remove item?' : 'Confirm checkout?'}
        action={dialog.product ? 'Remove item' : 'Confirm checkout'} onCancel={() => setDialog(null)} onConfirm={confirm}>
        {dialog.product ? `Remove ${dialog.product.name} from your cart?` : `Complete demo checkout for ${count} ${count === 1 ? 'item' : 'items'} totaling ${money(total)}?`}
      </ConfirmationDialog>}
    </section>
  )
}
