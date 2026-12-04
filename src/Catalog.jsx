import { useSearch } from './SearchContext'
import { products } from './products'
import ProductCard from './components/ProductCard'
import styles from './Catalog.module.css'

function SearchBar() {
  const { query, setQuery } = useSearch()
  return (
    <input
      className={styles.search}
      type="search"
      aria-label="Search coffees"
      placeholder="Search by coffee, roast or tasting note"
      value={query}
      onChange={event => setQuery(event.target.value)}
    />
  )
}

export default function Catalog({ onAdd }) {
  const { query, setQuery } = useSearch()
  const term = query.trim().toLowerCase()
  const matches = products.filter(product =>
    [product.name, product.roast, product.notes].join(' ').toLowerCase().includes(term))

  return (
    <>
      <h1>Shop coffee</h1>
      <section aria-label="Coffee catalog">
        <SearchBar />
        <div className={styles.grid}>
          {matches.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </div>
        {matches.length === 0 && (
          <p>No coffees match your search. <button className="link" onClick={() => setQuery('')}>Clear search</button></p>
        )}
      </section>
    </>
  )
}
