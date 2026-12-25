import { useEffect, useState } from 'react'
import { searchMovies } from '../api/tmdb'
import FilmGrid from './FilmGrid'

function SearchResults({ query }) {
  const [films, setFilms] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false // stops a slow, older search replacing a newer one

    searchMovies(query)
      .then((films) => !ignore && setFilms(films))
      .catch((error) => !ignore && setError(error.message))

    return () => {
      ignore = true
    }
  }, [query])

  if (error) return <p role="alert">{error}</p>
  if (!films) return <p role="status">Loading films…</p>
  if (films.length === 0) {
    return <p>No films match that title. Check the spelling or try a shorter search.</p>
  }

  return <FilmGrid films={films} />
}

export default SearchResults
