import './index.css';
import Navbar            from './components/Navbar';
import HeroSection       from './components/HeroSection';
import MarqueeStrip      from './components/MarqueeStrip';
import ManifestoSection  from './components/ManifestoSection';
import ServicesSection   from './components/ServicesSection';
import GallerySection    from './components/GallerySection';
import LocationSection   from './components/LocationSection';
import FooterCTA         from './components/FooterCTA';
import ScrollIndicator   from './components/ScrollIndicator';

export default function App() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <ScrollIndicator />

      <main>
        <HeroSection />
        <MarqueeStrip />
        <ManifestoSection />
        <ServicesSection />
        <GallerySection />
        <LocationSection />
      </main>

      <FooterCTA />
    </>
  );
}
