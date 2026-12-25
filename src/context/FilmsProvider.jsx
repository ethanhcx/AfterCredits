import { useEffect, useState } from "react";
import { FilmsContext } from "./FilmsContext";

// Reads a saved list. Falls back to an empty list if nothing is saved or it can't be read.
function loadList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch {
    return [];
  }
}

function saveList(key, films) {
  try {
    localStorage.setItem(key, JSON.stringify(films));
  } catch {
    console.error(`Could not save your ${key} list in this browser.`);
  }
}

// Only keep what a FilmCard needs. The full TMDB film includes hundreds of credits,
// which would soon fill up local storage.
function toSavedFilm({ id, title, poster_path, release_date }) {
  return { id, title, poster_path, release_date };
}

function FilmsProvider({ children }) {
  // Passing the function (not its result) means storage is only read once, on first load
  const [watchlist, setWatchlist] = useState(() => loadList("watchlist"));
  const [watched, setWatched] = useState(() => loadList("watched"));

  // Save each list whenever it changes
  useEffect(() => saveList("watchlist", watchlist), [watchlist]);
  useEffect(() => saveList("watched", watched), [watched]);

  function isOnWatchlist(id) {
    return watchlist.some((film) => film.id === id);
  }
  function isWatched(id) {
    return watched.some((film) => film.id === id);
  }

  // 0 means not rated
  function getRating(id) {
    return watched.find((film) => film.id === id)?.rating ?? 0;
  }

  function toggleWatchlist(film) {
    if (isOnWatchlist(film.id)) {
      setWatchlist(watchlist.filter((item) => item.id !== film.id));
    } else {
      setWatchlist([toSavedFilm(film), ...watchlist]);
    }
  }

  function toggleWatched(film) {
    if (isWatched(film.id)) {
      setWatched(watched.filter((item) => item.id !== film.id));
    } else {
      setWatched([toSavedFilm(film), ...watched]);
      // remove a movie from your watchlist once it gets added to the watched list
      setWatchlist(watchlist.filter((item) => item.id !== film.id));
    }
  }

  // The rating is stored on the film in the watched list, so it is saved with it
  function rateFilm(film, rating) {
    if (isWatched(film.id)) {
      setWatched(watched.map((item) => (item.id === film.id ? { ...item, rating } : item)));
    } else {
      // You can only rate a film you've seen, so rating it marks it as watched too
      setWatched([{ ...toSavedFilm(film), rating }, ...watched]);
      setWatchlist(watchlist.filter((item) => item.id !== film.id));
    }
  }

  return (
    <FilmsContext.Provider
      value={{
        watchlist,
        watched,
        isOnWatchlist,
        isWatched,
        getRating,
        toggleWatchlist,
        toggleWatched,
        rateFilm,
      }}
    >
      {children}
    </FilmsContext.Provider>
  );
}

export default FilmsProvider;
