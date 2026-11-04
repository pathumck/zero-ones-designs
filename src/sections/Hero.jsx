import { ArrowDownRight } from 'lucide-react';
import { useCallback, useState } from 'react';
import HeroShowcase from '../components/HeroShowcase.jsx';
import PortfolioModal from '../components/PortfolioModal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Hero() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <span className="dot" aria-hidden="true" /> Zero Ones Designs
            </p>
            <h1 id="hero-title" className="hero__title">
              Designs that make you look <em>professional.</em>
            </h1>
            <p className="hero__lead">
              CV designs, portfolio websites and social media creatives that help you
              present yourself and your brand with confidence.
            </p>
            <div className="hero__actions">
              <WhatsAppButton messageKey="general">Get a Quote on WhatsApp</WhatsAppButton>
              <a className="btn btn--ghost" href="#portfolio">
                <span>View Our Work</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>
            <ul className="hero__services" aria-label="Services">
              <li>CV / Resume</li>
              <li>Portfolio Websites</li>
              <li>Social Media Posts</li>
            </ul>
          </div>

          <div className="hero__visual">
            <HeroShowcase onOpen={setActive} />
          </div>
        </div>
      </section>
      {active && <PortfolioModal item={active} onClose={close} />}
    </>
  );
}
