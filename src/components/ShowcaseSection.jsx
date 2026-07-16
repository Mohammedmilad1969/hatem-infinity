import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 'ceramic-panther',
    src: '/assets/ceramic-panther.png',
    name: 'الفهد السيراميكي',
    nameLatin: 'Ceramic Cheetah',
    type: 'منحوتة فنية — Art Sculpture',
    positionY: 'bottom',
    bg: 'linear-gradient(160deg, #1a0f0f 0%, #100a08 100%)',
  },
  {
    id: 'red-astronaut',
    src: '/assets/red-astronaut.png',
    name: 'رائد الفضاء الأحمر',
    nameLatin: 'Red Astronaut',
    type: 'تمثال عصري — Contemporary Sculpture',
    positionY: 'center',
    bg: 'linear-gradient(160deg, #1a0808 0%, #0e0808 100%)',
  },
  {
    id: 'showroom-collection',
    src: '/assets/showroom-collection.png',
    name: 'مجموعة المعرض',
    nameLatin: 'Showroom Collection',
    type: 'تشكيلة مختارة — Curated Selection',
    positionY: 'top',
    bg: 'linear-gradient(160deg, #120e08 0%, #0a0b0d 100%)',
  },
];

function ProductCard({ product, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        delay: index * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      const img = cardRef.current?.querySelector('img');
      if (!img) return;

      const onEnter = () => gsap.to(img, { y: -12, duration: 0.5, ease: 'power2.out' });
      const onLeave = () => gsap.to(img, { y: 0, duration: 0.6, ease: 'power2.inOut' });

      cardRef.current.addEventListener('mouseenter', onEnter);
      cardRef.current.addEventListener('mouseleave', onLeave);
    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <article
      ref={cardRef}
      className="showcase-card"
      id={`product-card-${product.id}`}
      style={{ background: product.bg }}
      aria-label={`${product.nameLatin} — ${product.type}`}
    >
      <img
        src={product.src}
        alt={product.nameLatin}
        loading="lazy"
        style={{
          objectPosition: `center ${product.positionY}`,
        }}
      />

      <div className="card-bracket" aria-hidden="true" />
      <div className="card-bracket-bl" aria-hidden="true" />

      <span className="card-number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="showcase-card-info">
        <span className="card-product-type">{product.type}</span>
        <div className="card-product-name">{product.name}</div>
        <span className="card-product-name-en">{product.nameLatin}</span>
      </div>
    </article>
  );
}

export default function ShowcaseSection() {
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className="showcase-section"
      id="showcase"
      aria-label="Product Showcase — Infinity Collection"
    >
      <header ref={headerRef} className="showcase-header">
        <span className="section-label">المجموعة المختارة — The Collection</span>
        <h2 className="section-title">
          قطع تتحدث عن <em style={{ color: 'var(--gold-light)' }}>نفسها</em>
        </h2>
      </header>

      <div className="showcase-grid">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
