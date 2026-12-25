import { useSearchParams } from 'react-router-dom'
import FilmRow from '../components/FilmRow'
import SearchBar from '../components/SearchBar'
import SearchResults from '../components/SearchResults'

// Each "list" matches a TMDB address, e.g. /movie/top_rated
const ROWS = [
  { title: 'Popular', list: 'popular' },
  { title: 'In cinemas now', list: 'now_playing' },
  { title: 'Coming soon', list: 'upcoming' },
  { title: 'Top rated', list: 'top_rated' },
]

function SearchPage() {
  // The search lives in the URL (/?q=alien), so the back button and refresh keep it.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  return (
    <>
      {/* Changing "key" makes React start the component fresh for each new search */}
      <SearchBar
        key={`bar-${query}`}
        initialQuery={query}
        onSearch={(text) => setSearchParams(text ? { q: text } : {})}
      />
      <h1 className="results-heading">{query ? `Results for “${query}”` : 'Explore films'}</h1>

      {query ? (
        <SearchResults key={`results-${query}`} query={query} />
      ) : (
        ROWS.map((row) => <FilmRow key={row.list} title={row.title} list={row.list} />)
      )}
    </>
  )
}

export default SearchPage
