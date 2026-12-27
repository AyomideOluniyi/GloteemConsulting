import { BookReview } from '@/content/reviews';

export default function ReviewCard({ review }: { review: BookReview }) {
  return (
    <div
      style={{
        breakInside: 'avoid',
        marginBottom: '1.5rem',
        backgroundColor: '#F7F5F0',
        borderLeft: '4px solid #C9A84C',
        borderRadius: '0 12px 12px 0',
        padding: '1.75rem',
        boxShadow: '0 2px 12px rgba(27,42,74,0.06)',
      }}
    >
      <p role="img" aria-label="5 out of 5 stars" style={{ color: '#C9A84C', fontSize: '1.1rem', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
        ★★★★★
      </p>
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: '700', color: '#1B2A4A', fontSize: '1.1rem', lineHeight: '1.35', marginBottom: '0.6rem' }}>
        {review.title}
      </h3>
      {review.quote.split('\n').map((para, i) => (
        <p key={i} style={{ color: '#333', fontSize: '0.95rem', lineHeight: '1.7', fontStyle: 'italic', marginBottom: '0.75rem' }}>
          {para}
        </p>
      ))}
      <p style={{ color: '#1B2A4A', fontWeight: '700', fontSize: '0.95rem', margin: '1.1rem 0 0' }}>{review.name}</p>
      {review.verified && <p style={{ color: '#666', fontSize: '0.8rem', marginTop: '0.2rem' }}>Verified Purchase</p>}
    </div>
  );
}
