import { useState } from 'react'

function SearchBar({ initialQuery, onSearch }) {
  const [text, setText] = useState(initialQuery)

  function handleSubmit(event) {
    event.preventDefault()
    onSearch(text.trim())
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor="film-search">Find a film</label>
      <div className="search-bar-row">
        <input
          id="film-search"
          type="search"
          placeholder="Film title"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="button">Search</button>
      </div>
    </form>
  )
}

export default SearchBar
