import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, size = 14, showValue = false }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            size={size}
            className={n <= Math.round(rating) ? 'fill-amber text-amber' : 'fill-transparent text-ink/20'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue && <span className="text-xs text-ink/50 ml-1">{rating.toFixed(1)}</span>}
    </div>
  );
};

export default StarRating;
