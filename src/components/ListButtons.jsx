import { useFilms } from "../context/FilmsContext";

function ListButtons({ film }) {
    const { isOnWatchlist, isWatched, toggleWatchlist, toggleWatched } = useFilms()
    const onWatchlist = isOnWatchlist(film.id)
    const seenFilm = isWatched(film.id)

    return (
        <div className="list-buttons">
            <button
                type="button"
                className={onWatchlist ? "button" : "button button-outline"}
                onClick={() => toggleWatchlist(film)}
            >
                {onWatchlist ? "On your watchlist" : "Add to watchlist"}
            </button>
            <button
                type="button"
                className={seenFilm ? "button": "button button-outline"}
                onClick={() => toggleWatched(film)}
            >
                {seenFilm ? "Watched" : "Mark as watched"}
            </button>
        </div>
    )
}

export default ListButtons;