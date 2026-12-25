import { useLocation, useNavigate } from 'react-router-dom'

function BackButton() {
  const navigate = useNavigate()
  const location = useLocation()

  function handleClick() {
    // "default" means this is the first page opened, e.g. from a shared link,
    // so there is nothing in the app to go back to. Go to the search page instead.
    if (location.key === 'default') {
      navigate('/')
    } else {
      navigate(-1)
    }
  }

  return (
    <button type="button" className="back-button" onClick={handleClick}>
      <span aria-hidden="true">‹</span> Back
    </button>
  )
}

export default BackButton
