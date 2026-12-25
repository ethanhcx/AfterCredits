const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const TOKEN = import.meta.env.VITE_TMDB_TOKEN

// Every TMDB call goes through here, so the token and error handling live in one place.
async function request(path, params = {}) {
  if (!TOKEN) {
    throw new Error('No TMDB token found. Check VITE_TMDB_TOKEN in .env, then restart npm run dev.')
  }

  const res = await fetch(`${BASE_URL}${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  })

  if (res.status === 401) throw new Error('TMDB rejected the token. Check VITE_TMDB_TOKEN in .env.')
  if (res.status === 404) throw new Error('TMDB has no film at this address.')
  if (!res.ok) throw new Error(`TMDB returned an error (${res.status}). Try again in a moment.`)

  return res.json()
}

export async function searchMovies(query) {
  const data = await request('/search/movie', { query })
  return data.results
}

// list is one of TMDB's ready-made lists: popular, now_playing, upcoming or top_rated.
// region makes "in cinemas" and "coming soon" use UK release dates.
export async function getFilmList(list) {
  const data = await request(`/movie/${list}`, { region: 'GB' })
  return data.results
}

// append_to_response adds the cast and crew, so one call covers the whole film page.
export function getMovie(id) {
  return request(`/movie/${id}`, { append_to_response: 'credits' })
}

// Some films have no poster, so this can return null.
export function getPosterUrl(posterPath, size = 'w342') {
  return posterPath ? `${IMAGE_URL}/${size}${posterPath}` : null
}
