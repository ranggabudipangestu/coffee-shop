import { createContext, useContext, useState } from 'react'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('')
  return <SearchContext.Provider value={{ query, setQuery }}>{children}</SearchContext.Provider>
}

export function useSearch() {
  const search = useContext(SearchContext)
  if (!search) throw new Error('useSearch requires a SearchProvider')
  return search
}
