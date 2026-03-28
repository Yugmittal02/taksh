import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, size = 14, showNumber = false }) {
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map(i => (
                <Star
                    key={i}
                    size={size}
                    fill={i <= Math.round(rating) ? 'var(--accent)' : 'none'}
                    color={i <= Math.round(rating) ? 'var(--accent)' : 'var(--border-dark)'}
                />
            ))}
            {showNumber && (
                <span style={{ marginLeft: '4px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-2)' }}>
                    {rating}
                </span>
            )}
        </span>
    );
}
