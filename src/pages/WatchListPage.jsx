import FilmGrid from "../components/FilmGrid"
import { useFilms } from "../context/FilmsContext"

function WatchList() {
    const { watchlist } = useFilms()
    return (
        <>
            <h1 className="results-heading">Your Watchlist</h1>
            {watchlist.length === 0 ? <p>You have no films on your watchlist</p> : <FilmGrid films={watchlist}/>}
        </>
    )
}

export default WatchList
