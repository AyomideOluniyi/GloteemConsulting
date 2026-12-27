import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import TestimonialCard from '@/components/TestimonialCard';
import PillarCard from '@/components/PillarCard';
import { servicePillars } from '@/content/services';
import { testimonials } from '@/content/testimonials';
import { publications } from '@/content/publications';
import { INTEGRATIONS } from '@/config/integrations';

export default function Home() {
  const heroButtons = [
    {
      label: 'Book a Strategy Consultation',
      href: INTEGRATIONS.calendly.url,
      variant: 'primary' as const,
      target: '_blank',
    },
    {
      label: 'Explore Our Services',
      href: '#services',
      variant: 'secondary' as const,
    },
  ];

  return (
    <main>
      {/* HERO */}
      <Hero
        headline="Building Confident Leaders and Strengthening Organisations with Purpose"
        subheadline="Gloteem Consulting is a leadership and organisational development consultancy supporting emerging leaders, founders, small and medium enterprises, and healthcare organisations. We combine strategic advisory, operational structure and compassionate leadership development to help you build sustainable systems that deliver service excellence."
        ctaButtons={heroButtons}
      />

      {/* POSITIONING STATEMENT */}
      <section className="section-white section-padding">
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#E07B39', fontWeight: '600', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Where Strategy Meets Heart
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.15rem', lineHeight: '1.8', color: '#444' }}>
            Leadership and organisational growth can feel complex, particularly within regulated or rapidly evolving sectors.
            At Gloteem Consulting, we provide structured leadership development, organisational advisory and healthcare consultancy
            services designed to bring clarity, alignment and measurable improvement.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.15rem', lineHeight: '1.8', color: '#444', marginTop: '1rem' }}>
            We support organisations transitioning from reactive management to intentional leadership by strengthening systems,
            improving service delivery frameworks and designing scalable operational structures.
          </p>
        </div>
      </section>

      <div className="divider-gold" />

      {/* THREE EXPERTISE PILLARS */}
      <section id="services" className="section-cream section-padding">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ color: '#E07B39', fontWeight: '600', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              What We Do
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: '700', color: '#1B2A4A', margin: 0 }}>
              Our Areas of Expertise
            </h2>
          </div>
          <div className="pillar-grid">
            {servicePillars.map((pillar) => (
              <PillarCard key={pillar.id} pillar={pillar} minimal={true} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* PUBLICATIONS */}
      <section id="publications" className="section-white section-padding">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: '700', color: '#1B2A4A', marginBottom: '0.75rem' }}>
              Books and Journals
            </h2>
            <p style={{ color: '#444', fontSize: '1.05rem', lineHeight: '1.7' }}>
              Practical guides and guided journals by Glory Adebanjo-Taiwo.
            </p>
          </div>
          <div className="cover-row">
            {publications.map((p) => (
              <Link key={p.id} href="/book">
                <Image src={p.cover} alt={`${p.title} cover`} width={p.coverWidth} height={p.coverHeight} sizes="240px" />
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link href="/book" className="publication-cta" style={{ display: 'inline-block', padding: '0.85rem 2rem' }}>
              View All Books
            </Link>
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* TESTIMONIALS */}
      <section className="section-cream section-padding">
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#E07B39', fontWeight: '600', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Client Stories
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: '700', color: '#1B2A4A', margin: 0 }}>
              What Our Clients Say
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <div className="divider-gold" />

      {/* CLOSING CTA */}
      <section className="cta-section" style={{ backgroundColor: '#1B2A4A', padding: '6rem 2rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: '700',
              color: 'white',
              marginBottom: '1rem',
              lineHeight: '1.2',
            }}
          >
            Ready to Strengthen Your Leadership and Organisational Systems?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.7' }}>
            Book a leadership strategy consultation today and begin building a structured, sustainable future for your organisation.
          </p>
          <a
            href={INTEGRATIONS.calendly.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              backgroundColor: '#E07B39',
              color: 'white',
              padding: '1rem 2.5rem',
              borderRadius: '6px',
              fontWeight: '700',
              fontSize: '1.05rem',
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(224,123,57,0.4)',
            }}
          >
            Book a Strategy Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
