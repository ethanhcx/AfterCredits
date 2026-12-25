const STARS = [1, 2, 3, 4, 5]

// Shows a rating without being clickable. StarRating is the version you can click.
function CardRating({ rating }) {
  return (
    <p className="card-rating" role="img" aria-label={`You rated this ${rating} out of 5`}>
      {STARS.map((star) => (
        <span key={star} className={star <= rating ? 'star-filled' : undefined}>
          ★
        </span>
      ))}
    </p>
  )
}

export default CardRating
