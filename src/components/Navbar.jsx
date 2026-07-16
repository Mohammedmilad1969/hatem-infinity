import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`} role="navigation" aria-label="Main Navigation">
      <img
        src="/assets/logo.png"
        alt="شركة انفينيتي"
        className="navbar-logo"
      />

      <button className="navbar-hamburger" onClick={() => setMenuOpen((o) => !o)} aria-label="فتح القائمة">
        <span /><span /><span />
      </button>

      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li><a href="#about" onClick={close}>من نحن</a></li>
        <li><a href="#gallery" onClick={close}>المعرض</a></li>
        <li><a href="#location" onClick={close}>الموقع</a></li>
        <li>
          <a
            href="https://wa.me/218925443666"
            target="_blank"
            rel="noopener noreferrer"
            id="nav-whatsapp-link"
            className="navbar-cta"
            onClick={close}
          >
            تواصل معنا
          </a>
        </li>
      </ul>
    </nav>
  );
}
