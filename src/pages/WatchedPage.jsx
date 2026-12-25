import FilmGrid from "../components/FilmGrid"
import { useFilms } from "../context/FilmsContext"

function Watched() {
    const { watched } = useFilms()
    return (
        <>
            <h1 className="results-heading">Your Watched Films</h1>
            {watched.length === 0 ? <p>You have not watched any films yet</p> : <FilmGrid films={watched}/>}
        </>
    )
}

export default Watched
