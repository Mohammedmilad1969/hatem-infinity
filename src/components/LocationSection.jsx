import { useEffect, useRef } from 'react';
import useReveal from '../hooks/useReveal';

export default function LocationSection() {
  const sectionRef = useRef(null);
  const pinRef     = useReveal();
  const cityRef    = useReveal();
  const addressRef = useReveal();
  const ornamentRef = useReveal();
  const mapRef     = useReveal();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const watermark = section.querySelector('.location-watermark');
    if (!watermark) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.top < viewH && rect.bottom > 0) {
        const progress = (viewH - rect.top) / (viewH + rect.height);
        watermark.style.transform = `translateY(${-progress * 80}px)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="location-section"
      id="location"
      aria-label="موقعنا — بنغازي"
    >
      <div className="location-watermark" aria-hidden="true">
        INFINITY
      </div>

      <div className="location-inner">
        <div ref={pinRef} className="location-pin-line rv" aria-hidden="true" style={{ transformOrigin: 'top' }} />
        <div className="location-pin-dot" aria-hidden="true" />

        <span className="section-label rv" style={{ display: 'block', marginBottom: '1.5rem' }}>
          زورونا
        </span>

        <h2 ref={cityRef} className="location-city rv">
          Benghazi
          <span className="location-country">Libya</span>
        </h2>

        <address ref={addressRef} className="location-address rv" style={{ fontStyle: 'normal' }}>
          <strong>Infinity Engineering Group</strong>
          <br />
          شركة انفينيتي للأعمال الهندسية
          <br />
          <strong>طريق الهواري</strong>
          <br />
          بجانب مطعم الخشمي
          <br />
          بنغازي، ليبيا
        </address>

        <div ref={ornamentRef} className="ornament-divider rv" aria-hidden="true">
          <div className="ornament-line" />
          <div className="ornament-diamond" />
          <div className="ornament-line right" />
        </div>

        <a
          href="tel:+218925443666"
          className="location-phone"
          id="location-phone-link"
          dir="ltr"
        >
          +218 92 544 3666
        </a>

        <div ref={mapRef} className="location-map-wrap rv">
          <iframe
            src="https://www.google.com/maps?q=Infinity+Engineering+Group+Benghazi+Libya&z=12&output=embed"
            className="location-map-iframe"
            title="Infinity Engineering Group — Benghazi, Libya"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            href="https://www.google.com/maps/search/Infinity+Engineering+Group+Benghazi+Libya/@32.12,20.07,13z"
            target="_blank"
            rel="noopener noreferrer"
            className="location-map-link"
          >
            فتح في خرائط جوجل
          </a>
        </div>
      </div>
    </section>
  );
}
