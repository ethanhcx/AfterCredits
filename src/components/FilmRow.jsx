import { useEffect, useRef, useState } from 'react'
import { getFilmList } from '../api/tmdb'
import FilmCard from './FilmCard'

// One sideways-scrolling row. "list" is the TMDB list to show, such as "popular".
function FilmRow({ title, list }) {
  const [films, setFilms] = useState(null)
  const [error, setError] = useState(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const rowRef = useRef(null) // the <ul>, so the arrow buttons can scroll it

  useEffect(() => {
    let ignore = false

    getFilmList(list)
      .then((films) => !ignore && setFilms(films))
      .catch((error) => !ignore && setError(error.message))

    return () => {
      ignore = true
    }
  }, [list])

  // direction is -1 for back and 1 for forward. Moves most of a screen at a time.
  function scroll(direction) {
    const row = rowRef.current
    row.scrollBy({ left: direction * row.clientWidth * 0.8 })
  }

  function handleScroll(event) {
    const { scrollLeft, clientWidth, scrollWidth } = event.currentTarget
    setAtStart(scrollLeft < 5)
    setAtEnd(scrollLeft + clientWidth > scrollWidth - 5)
  }

  return (
    <section className="film-row-section" aria-label={title}>
      <div className="film-row-header">
        <h2>{title}</h2>
        <div className="film-row-arrows">
          <button type="button" aria-label={`Back through ${title}`} disabled={!films || atStart} onClick={() => scroll(-1)}>
            ‹
          </button>
          <button type="button" aria-label={`More of ${title}`} disabled={!films || atEnd} onClick={() => scroll(1)}>
            ›
          </button>
        </div>
      </div>

      {error && <p role="alert">{error}</p>}
      {!films && !error && <p className="film-row-loading" role="status">Loading films…</p>}
      {films && (
        <ul className="film-row" ref={rowRef} onScroll={handleScroll}>
          {films.map((film) => (
            <li key={film.id}>
              <FilmCard film={film} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default FilmRow
