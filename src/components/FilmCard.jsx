import { Link } from 'react-router-dom'
import CardRating from './CardRating'
import Poster from './Poster'

function FilmCard({ film }) {
  return (
    <Link to={`/film/${film.id}`} className="film-card">
      <Poster film={film} />
      <h2>{film.title}</h2>
      <p className="muted">{film.release_date?.slice(0, 4) || 'Year unknown'}</p>
      {/* Only films in your watched list have a rating */}
      {film.rating > 0 && <CardRating rating={film.rating} />}
    </Link>
  )
}

export default FilmCard
