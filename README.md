# AfterCredits

A film tracker inspired by Letterboxd. Search for films, explore what's popular, and keep lists of what you want to watch and what you've seen.

Built with React and the [TMDB API](https://developer.themoviedb.org/docs).

## Features

- **Search** for films by title
- **Explore** swipeable rows of popular, top rated, current and upcoming films
- **Film pages** with the poster, description, genres, running time, director and composer
- **Watchlist and Watched lists**, saved in the browser so they survive a refresh
- **Star ratings** out of five, saved with your watched films and shown on the Watched page
- Works on desktop and mobile, with keyboard and reduced motion support

## Built with

- React 19
- React Router 6
- Vite
- Plain CSS

## Run it locally

You'll need [Node.js](https://nodejs.org) 22.12 or later and a free TMDB account.

1. Clone the repo and install the packages:

   ```bash
   git clone https://github.com/ethanhcx/AfterCredits.git
   cd AfterCredits
   npm install
   ```

2. Get an **API Read Access Token** from your [TMDB API settings](https://www.themoviedb.org/settings/api).

3. Create a file called `.env` in the top folder, next to `package.json`:

   ```
   VITE_TMDB_TOKEN=your_read_access_token
   ```

   Git ignores this file, so your token won't be committed.

4. Start the app and open <http://localhost:5173>:

   ```bash
   npm run dev
   ```

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Runs the built site locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
src/
├── api/          TMDB requests
├── components/   Reusable pieces such as FilmCard, FilmRow and StarRating
├── context/      The watchlist and watched lists, shared across the app
├── pages/        Search, film, watchlist and watched pages
├── App.jsx       Layout and routes
└── index.css     All styles
```

`FilmsProvider` holds both lists, including your ratings, and saves them to local storage whenever they change. Components read and update them with the `useFilms` hook.

## Deploying to Render

Create a **Static Site** with these settings:

| Setting | Value |
|---|---|
| Root Directory | Leave blank |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |
| Environment variable | `VITE_TMDB_TOKEN` |
| Rewrite rule | `/*` to `/index.html` |

The rewrite rule lets pages such as `/watchlist` load when they're refreshed.

## Known limitations

- Lists and ratings are saved in one browser only, so they don't sync between devices.
- The TMDB token is included in the built site, so visitors can find it. A small backend would keep it private.

## Next steps

- [ ] Move TMDB requests to a backend
- [ ] Add rows by genre

## Credits

Film data and images come from [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB.
