import { Star } from 'lucide-react';

const StarWidget = ({ rating, maxStars = 5, size = 20, interactive = false, onRatingChange }) => {
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    const filled = i <= rating;
    const halfFilled = !filled && i - 0.5 <= rating;

    stars.push(
      <button
        key={i}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onRatingChange?.(i)}
        className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
      >
        <Star
          size={size}
          className={`${
            filled
              ? 'fill-yellow-400 text-yellow-400'
              : halfFilled
              ? 'fill-yellow-400/50 text-yellow-400'
              : 'fill-gray-200 text-gray-200'
          } transition-colors`}
        />
      </button>
    );
  }

  return <div className="flex gap-1">{stars}</div>;
};

export default StarWidget;