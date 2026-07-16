import { useEffect, useRef } from 'react';

const WHATSAPP = 'https://wa.me/218925443666';

const WaIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const onScroll = () => {
      const scrollY = window.scrollY;
      const h = section.offsetHeight;
      if (scrollY < h) {
        const progress = scrollY / h;
        content.style.opacity = 1 - progress * 2.5;
        content.style.transform = `translateY(${-scrollY * 0.4}px)`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      id="home"
      aria-label="إنفينيتي — ديكور المنازل والمحال التجارية"
    >
      <div className="hero-video-wrap">
        <iframe
          src="https://www.youtube.com/embed/ozedJXVSVQk?autoplay=1&mute=1&loop=1&playlist=ozedJXVSVQk&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
          title="Infinity Showroom"
          className="hero-video-iframe"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen={false}
          frameBorder="0"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-orb hero-orb-3" aria-hidden="true" />
      <div className="hero-orb hero-orb-4" aria-hidden="true" />
      <div className="hero-orb hero-orb-5" aria-hidden="true" />

      <div className="hero-vline hero-vline-l" aria-hidden="true" />
      <div className="hero-vline hero-vline-r" aria-hidden="true" />

      <div className="hero-center-line" aria-hidden="true" />

      <div className="hero-watermark" aria-hidden="true">
        <img src="/assets/logo.png" alt="" className="hero-watermark-logo" />
      </div>

      <div ref={contentRef} className="hero-content hero-content-anim">
        <h1 className="hero-title" aria-label="لكل زاوية لمسة">
          <span className="hero-title-line hero-title-line-1 hero-fade-in hero-delay-2">
            لكل زاوية
          </span>
          <span className="hero-title-line hero-title-line-2 hero-fade-in hero-delay-3">
            لمسة<span className="hero-title-dot">.</span>
          </span>
        </h1>

        <div className="hero-cta-group hero-fade-in hero-delay-5">
          <a
            id="hero-whatsapp-btn"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WaIcon size={18} />
            تواصل عبر الواتساب
          </a>
          <a href="#gallery" className="btn-ghost" id="hero-explore-btn">
            استعرض المجموعة
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>
      </div>

      <div className="hero-floor-line" aria-hidden="true" />

      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-mouse">
          <div className="scroll-mouse-dot" />
        </div>
        <span>اسحب للأسفل</span>
      </div>
    </section>
  );
}
