import { Link, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import FilmPage from './pages/FilmPage'
import SearchPage from './pages/SearchPage'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/film/:id" element={<FilmPage />} />
          <Route path="/watchlist" />
          <Route path="/watched"/>
          <Route path="*" element={<p>This page doesn’t exist. <Link to="/">Find a film</Link></p>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
