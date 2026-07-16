import useReveal from '../hooks/useReveal';

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="16" cy="16" r="14" />
        <path d="M16 6 L16 26 M10 12 L16 6 L22 12" />
        <circle cx="16" cy="20" r="3" />
      </svg>
    ),
    titleAr: 'التماثيل والمنحوتات',
    desc: 'تشكيلات فنية يدوية الصنع تضفي طابعاً فريداً على أي مساحة، منزلاً كانت أم متجراً.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="24" height="24" rx="1" />
        <line x1="4" y1="16" x2="28" y2="16" />
        <line x1="16" y1="4" x2="16" y2="28" />
        <circle cx="16" cy="16" r="5" />
      </svg>
    ),
    titleAr: 'ديكور المنازل والمحال التجارية',
    desc: 'قطع مختارة بعناية لتحويل أي مساحة — منزلاً كان أم متجراً — إلى معرض فني شخصي.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M6 28 L16 4 L26 28 Z" />
        <line x1="10" y1="20" x2="22" y2="20" />
        <circle cx="16" cy="14" r="2" />
      </svg>
    ),
    titleAr: 'التحف السيراميكية',
    desc: 'تحف سيراميكية فاخرة تناسب المنازل والمكاتب والمحال التجارية بطابع كلاسيكي وعصري.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="16" cy="16" r="12" />
        <circle cx="16" cy="16" r="6" />
        <circle cx="16" cy="16" r="1" fill="currentColor" />
        <line x1="16" y1="4" x2="16" y2="8" />
        <line x1="16" y1="24" x2="16" y2="28" />
        <line x1="4" y1="16" x2="8" y2="16" />
        <line x1="24" y1="16" x2="28" y2="16" />
      </svg>
    ),
    titleAr: 'التصميم الداخلي',
    desc: 'استشارات تصميم داخلي للمنازل والمكاتب والمحال التجارية والفنادق.',
  },
];

export default function ServicesSection() {
  const headerRef = useReveal();
  const card1Ref  = useReveal();
  const card2Ref  = useReveal();
  const card3Ref  = useReveal();
  const card4Ref  = useReveal();

  const cardRefs = [card1Ref, card2Ref, card3Ref, card4Ref];

  return (
    <section
      className="services-section"
      id="services"
      aria-label="خدمنا"
    >
      <div className="services-glow" aria-hidden="true" />

      <header ref={headerRef} className="services-header rv">
        <span className="section-label">ماذا نقدم</span>
        <h2 className="section-title">
          فن يتجاوز الحدود
        </h2>
        <p className="services-subtitle">
          نقدّم تشكيلة واسعة من الخدمات والقطع الفنية لتلبية احتياجات المنازل والمحال التجارية والمكاتب
        </p>
      </header>

      <div className="services-grid">
        {services.map((s, i) => (
          <article key={i} ref={cardRefs[i]} className={`service-card rv rv-delay-${i + 1}`}>
            <div className="service-card-icon">{s.icon}</div>
            <div className="service-card-number">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="service-card-title">
              <span className="service-card-title-ar">{s.titleAr}</span>
            </h3>
            <p className="service-card-desc">{s.desc}</p>
            <div className="service-card-line" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
