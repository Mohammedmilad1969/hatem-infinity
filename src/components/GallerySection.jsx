import { useRef, useCallback, useState, useEffect } from 'react';
import useReveal from '../hooks/useReveal';
import Lightbox from './Lightbox';

const WHATSAPP = 'https://wa.me/218925443666';

const photos = [
  { src: '/assets/747505165_122120972415352673_615424911098144484_n.jpg' },
  { src: '/assets/747505308_122120973003352673_3744156993640022834_n.jpg' },
  { src: '/assets/747505440_122120973051352673_8712919787445988331_n.jpg' },
  { src: '/assets/747513131_122120972703352673_2584772893829460971_n.jpg' },
  { src: '/assets/747513139_122120972355352673_8126358035844171480_n.jpg' },
  { src: '/assets/747526618_122120973321352673_9166044143462059503_n.jpg' },
  { src: '/assets/747536122_122120972607352673_7849312494847472755_n.jpg' },
  { src: '/assets/747536186_122120973255352673_8539780903707452826_n.jpg' },
  { src: '/assets/747536290_122120972739352673_2535585566898544692_n.jpg' },
  { src: '/assets/747536364_122120973231352673_8340484310080017581_n.jpg' },
  { src: '/assets/747536730_122120973357352673_5087038822664161819_n.jpg' },
  { src: '/assets/747549058_122120972781352673_3809819185535683570_n.jpg' },
  { src: '/assets/747549354_122120972505352673_1878390698199015886_n.jpg' },
  { src: '/assets/747561445_122120972619352673_4220432317981757479_n.jpg' },
  { src: '/assets/747573227_122120973297352673_382917653191678504_n.jpg' },
  { src: '/assets/747573247_122120973177352673_2343785470759695908_n.jpg' },
  { src: '/assets/747587059_122120973063352673_2720098360426899962_n.jpg' },
  { src: '/assets/747588251_122120973369352673_4626239754639558332_n.jpg' },
  { src: '/assets/747604634_122120972427352673_7955676328329974492_n.jpg' },
  { src: '/assets/747604772_122120973015352673_1323381892938530712_n.jpg' },
  { src: '/assets/747612941_122120972493352673_5095817355423703484_n.jpg' },
  { src: '/assets/747643057_122120972343352673_5251336954037762673_n.jpg' },
  { src: '/assets/747753666_122120972667352673_3392729344111137374_n.jpg' },
  { src: '/assets/747761354_122120972883352673_3679575582796495702_n.jpg' },
  { src: '/assets/748097042_122120973189352673_7958190555545468153_n.jpg' },
];

function TiltCard({ item, onOpen }) {
  const cardRef = useRef(null);

  const handleOpen = useCallback(() => onOpen(item.src), [item.src, onOpen]);

  return (
    <article
      ref={cardRef}
      className="gallery-3d-card"
      onClick={handleOpen}
      style={{ cursor: 'zoom-in' }}
    >
      <div className="gallery-3d-img-wrap">
        <img
          src={item.src}
          alt="قطعة من معرض انفينيتي"
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div className="gallery-3d-img-overlay" />
      </div>
    </article>
  );
}

export default function GallerySection() {
  const headerRef = useReveal();
  const stageRef  = useReveal();
  const sectionRef = useRef(null);
  const gridRef   = useRef(null);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const maxTranslate = grid.scrollWidth - section.offsetWidth;
    let progress = 0;
    let touchStartY = 0;
    const sensitivity = 0.002;
    const THRESHOLD = 0.001;

    const applyTransform = (p) => {
      progress = Math.max(0, Math.min(1, p));
      grid.style.transform = `translateX(${maxTranslate * progress}px)`;
    };

    const isWithinSticky = (y) => {
      const sticky = section.querySelector('.gallery-sticky-wrap');
      if (!sticky) return false;
      const r = sticky.getBoundingClientRect();
      return y >= r.top && y <= r.bottom;
    };

    const onWheel = (e) => {
      if (!isWithinSticky(e.clientY)) return;
      const next = progress + e.deltaY * sensitivity;
      if (progress <= THRESHOLD && e.deltaY < 0) return;
      if (progress >= 1 - THRESHOLD && e.deltaY > 0) return;
      e.preventDefault();
      applyTransform(next);
    };

    const onTouchStart = (e) => {
      if (!isWithinSticky(e.touches[0].clientY)) {
        touchStartY = 0;
        return;
      }
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!touchStartY) return;
      if (!isWithinSticky(e.touches[0].clientY)) {
        touchStartY = 0;
        return;
      }
      const dy = touchStartY - e.touches[0].clientY;
      touchStartY = e.touches[0].clientY;
      const next = progress + dy * sensitivity * 2;

      if (next <= 0) {
        applyTransform(0);
        return;
      }
      if (next >= 1) {
        applyTransform(1);
        return;
      }

      e.preventDefault();
      applyTransform(next);
    };

    const onTouchEnd = () => { touchStartY = 0; };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="gallery-section"
      id="gallery"
      aria-label="معرضنا"
    >
      <header ref={headerRef} className="gallery-header rv">
        <span className="section-label">معرضنا</span>
        <h2 className="section-title">
          من معرضنا
        </h2>
      </header>

      <div className="gallery-sticky-wrap">
        <div ref={stageRef} className="gallery-3d-stage">
          <div ref={gridRef} className="gallery-3d-perspective">
            {photos.map((item, i) => (
              <TiltCard key={i} item={item} onOpen={(src) => setLightbox(src)} />
            ))}
          </div>
        </div>

        <div className="gallery-cta" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <a
            href={`${WHATSAPP}?text=${encodeURIComponent('أرغب بزيارة معرض انفينيتي')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            زوروا معرضنا للمنازل والمحال التجارية
          </a>
        </div>
      </div>

      {lightbox && (
        <Lightbox src={lightbox} alt="صورة معرض" onClose={() => setLightbox(null)} />
      )}
    </section>
  );
}
