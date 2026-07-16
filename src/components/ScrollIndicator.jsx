import { useState, useEffect, useCallback } from 'react';

const sections = [
  { id: 'home',      label: 'الرئيسية' },
  { id: 'about',     label: 'من نحن' },
  { id: 'services',  label: 'خدماتنا' },
  { id: 'gallery',   label: 'المعرض' },
  { id: 'location',  label: 'الموقع' },
];

export default function ScrollIndicator() {
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    setProgress(docH > 0 ? (scrollY / docH) * 100 : 0);

    let current = sections[0].id;
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
        current = s.id;
      }
    }
    setActive(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="scroll-nav" aria-label="التنقل بين الأقسام">
      {/* Progress line */}
      <div className="scroll-nav-track">
        <div
          className="scroll-nav-fill"
          style={{ height: `${progress}%` }}
        />
      </div>

      {/* Section dots */}
      <div className="scroll-nav-dots">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`scroll-nav-dot ${active === s.id ? 'active' : ''}`}
            onClick={() => scrollTo(s.id)}
            aria-label={s.label}
            title={s.label}
          >
            <span className="scroll-nav-dot-inner" />
            <span className="scroll-nav-tooltip">{s.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
