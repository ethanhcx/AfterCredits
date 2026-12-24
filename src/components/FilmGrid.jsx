import FilmCard from './FilmCard'

function FilmGrid({ films }) {
  return (
    <ul className="film-grid">
      {films.map((film) => (
        <li key={film.id}>
          <FilmCard film={film} />
        </li>
      ))}
    </ul>
  )
}

export default FilmGrid
