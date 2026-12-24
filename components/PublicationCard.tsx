import Image from 'next/image';
import { Publication } from '@/content/publications';

export default function PublicationCard({ publication: p }: { publication: Publication }) {
  return (
    <article className="publication-card" id={p.id}>
      <div className="publication-cover">
        <Image
          src={p.cover}
          alt={`${p.title} cover`}
          width={p.coverWidth}
          height={p.coverHeight}
          sizes="240px"
        />
      </div>
      <p className="publication-format">{p.format}</p>
      <h3>{p.title}</h3>
      <p className="publication-description">{p.description}</p>
      {p.editions && (
        <p className="publication-editions">
          {p.editions.map((e) => (
            <a key={e.label} href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}, ${e.label}`}>
              {e.label}
            </a>
          ))}
        </p>
      )}
      <a className="publication-cta" href={p.cta.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.cta.label}: ${p.title}`}>
        {p.cta.label}
      </a>
    </article>
  );
}
