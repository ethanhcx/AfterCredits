import { getPosterUrl } from '../api/tmdb'

function Poster({ film, size }) {
  const url = getPosterUrl(film.poster_path, size)

  if (!url) return <div className="poster poster-missing">No poster</div>

  return <img className="poster" src={url} alt={`Poster for ${film.title}`} loading="lazy" />
}

export default Poster
