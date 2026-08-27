import { Star } from 'lucide-react';

export default function StarRating({ rating, onSelect, size = 16 }) {
  const stars = [1, 2, 3, 4, 5];
  if (onSelect) {
    return (
      <div className="star-input" role="radiogroup" aria-label="Rating">
        {stars.map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating >= n}
            aria-label={`${n} star${n > 1 ? 's' : ''}`}
            className={rating >= n ? 'on' : ''}
            onClick={() => onSelect(n)}
          >
            <Star aria-hidden="true" />
          </button>
        ))}
      </div>
    );
  }
  return (
    <span
      className="testi-stars"
      aria-label={`Rated ${rating} out of 5 stars`}
      style={{ display: 'inline-flex' }}
    >
      {stars.map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          style={{
            width: size,
            height: size,
            color: n <= Math.round(rating) ? 'var(--accent)' : 'var(--line)',
            fill: n <= Math.round(rating) ? 'var(--accent)' : 'transparent',
          }}
        />
      ))}
    </span>
  );
}
