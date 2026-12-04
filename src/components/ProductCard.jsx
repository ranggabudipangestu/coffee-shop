import { useState } from 'react'
import { money } from '../products'
import QuantityInput from './QuantityInput'
import styles from './ProductCard.module.css'

export default function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1)
  return (
    <article className={styles.product}>
      <div aria-hidden="true" className={styles.art} style={{ '--ink': product.color, backgroundColor: product.paper }}>
        <div className={styles.pouch}><div className={styles.label}><small>FIELDWORK</small><i /><b>{product.name}</b><small>250 G</small></div></div>
      </div>
      <div className={styles.info}>
        <small>{product.roast} / 250 g</small>
        <h3>{product.name}</h3>
        <p>{product.notes}</p>
        <strong>{money(product.price)}</strong>
        <div className={styles.buy}><QuantityInput name={product.name} value={quantity} onChange={setQuantity} />
          <button className="primary" onClick={() => onAdd(product, quantity)}>Add to cart</button>
        </div>
      </div>
    </article>
  )
}
