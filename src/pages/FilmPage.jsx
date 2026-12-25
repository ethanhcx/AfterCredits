import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMovie } from '../api/tmdb'
import BackButton from '../components/BackButton'
import Credits from '../components/Credits'
import Poster from '../components/Poster'
import StarRating from '../components/StarRating'
import ListButtons from '../components/ListButtons'
import { useFilms } from '../context/FilmsContext'

function FilmPage() {
  const { id } = useParams()
  const [film, setFilm] = useState(null)
  const [error, setError] = useState(null)
  const { getRating, rateFilm } = useFilms()

  useEffect(() => {
    let ignore = false

    getMovie(id)
      .then((film) => !ignore && setFilm(film))
      .catch((error) => !ignore && setError(error.message))

    return () => {
      ignore = true
    }
  }, [id])

  if (error) {
    return (
      <>
        <BackButton />
        <p role="alert">{error}</p>
      </>
    )
  }
  if (!film) return <p role="status">Loading film…</p>

  const facts = [
    film.release_date?.slice(0, 4),
    film.genres.map((genre) => genre.name).join(', '),
    film.runtime ? `${film.runtime} minutes` : null,
  ].filter(Boolean)

  return (
    <>
      <BackButton />
      <article className="film-page">
        <Poster film={film} size="w500" />
        <div className="film-info">
          <h1>{film.title}</h1>
          <p className="muted">{facts.join(', ')}</p>
          <p className="film-overview">{film.overview || 'TMDB has no description for this film yet.'}</p>
          <ListButtons film={film}/>
          <h2>Your rating</h2>
          <StarRating rating={getRating(film.id)} onRate={(rating) => rateFilm(film, rating)} />
        </div>
      </article>
      <Credits credits={film.credits} />
    </>
  )
}

export default FilmPage
