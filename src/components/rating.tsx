import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  max?: number;
}

/**
 * A small inline score indicator - dropped inside a normal markdown
 * table cell or prose for Catalog content, not a replacement for the
 * table itself.
 */
export function Rating({ value, max = 5 }: RatingProps) {
  return (
    <span className="kn-rating" aria-label={`${value} out of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={i < value ? 'kn-rating-star kn-rating-star-filled' : 'kn-rating-star'}
        />
      ))}
    </span>
  );
}
