import { Link, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import FilmPage from './pages/FilmPage'
import SearchPage from './pages/SearchPage'
import WatchList from './pages/WatchListPage'
import Watched from './pages/WatchedPage'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/film/:id" element={<FilmPage />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="/watched" element={<Watched />}/>
          <Route path="*" element={<p>This page doesn’t exist. <Link to="/">Find a film</Link></p>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
