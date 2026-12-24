const STARS = [1, 2, 3, 4, 5]

// The parent owns the rating (0 means not rated). Choosing the same star again clears it.
function StarRating({ rating, onRate }) {
  return (
    <div className="star-rating" role="group" aria-label="Your rating">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= rating ? 'star star-filled' : 'star'}
          aria-label={star === 1 ? '1 star' : `${star} stars`}
          aria-pressed={star === rating}
          onClick={() => onRate(star === rating ? 0 : star)}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default StarRating
