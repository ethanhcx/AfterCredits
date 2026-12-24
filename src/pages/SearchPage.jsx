import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getPopularMovies, searchMovies } from '../api/tmdb'
import FilmGrid from '../components/FilmGrid'
import SearchBar from '../components/SearchBar'

function SearchPage() {
  // The search lives in the URL (/?q=alien), so the back button and refresh keep it.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false // stops a slow, older search replacing a newer one

    const films = query ? searchMovies(query) : getPopularMovies()
    films
      .then((films) => !ignore && setResult({ query, films }))
      .catch((error) => !ignore && setResult({ query, error: error.message }))

    return () => {
      ignore = true
    }
  }, [query])

  // Still loading until the result we hold belongs to the current search.
  const loading = result?.query !== query

  return (
    <>
      <SearchBar
        key={query}
        initialQuery={query}
        onSearch={(text) => setSearchParams(text ? { q: text } : {})}
      />
      <h1 className="results-heading">{query ? `Results for “${query}”` : 'Popular films'}</h1>

      {loading && <p role="status">Loading films…</p>}
      {!loading && result.error && <p role="alert">{result.error}</p>}
      {!loading && result.films?.length === 0 && (
        <p>No films match that title. Check the spelling or try a shorter search.</p>
      )}
      {!loading && result.films?.length > 0 && <FilmGrid films={result.films} />}
    </>
  )
}

export default SearchPage
