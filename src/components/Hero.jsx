import { useState, useEffect, useRef } from 'react';
import './Hero.css';

const DURATION = 24 * 60 * 60; // 24 h en segundos

function useCountdown() {
  const [secs, setSecs] = useState(() => {
    const stored = Number(sessionStorage.getItem('countdown_end'));
    const now = Math.floor(Date.now() / 1000);
    if (stored && stored > now) return stored - now;
    const end = now + DURATION;
    sessionStorage.setItem('countdown_end', end);
    return DURATION;
  });

  useEffect(() => {
    const id = setInterval(() => {
      setSecs(prev => {
        if (prev <= 1) {
          const end = Math.floor(Date.now() / 1000) + DURATION;
          sessionStorage.setItem('countdown_end', end);
          return DURATION;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(secs / 3600)).padStart(2, '0');
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return { h, m, s };
}

const WA_LINK = 'https://wa.me/51975262030?text=Hola%20Nutri%20Point!%20Quiero%20la%20promo%20de%20la%20Gold%20Standard%20Vainilla';

// Imágenes y labels para el slideshow
const heroSlides = [
  {
    src: '/images/whey-product.png',
    alt: 'Gold Standard 100% Whey Vanilla Ice Cream 5lb',
    label: { top: 'VANILLA', main: 'ICE CREAM', sub: '5 lb / 73 srv' },
  },
  {
    src: '/images/iso-cool-creatina.png',
    alt: 'ISO Cool 5LB + Creatina Monohidratada Fruit Punch 300g',
    label: { top: 'ISO COOL', main: '+CREATINA', sub: '5 lb / 300g' },
  },
  {
    src: '/images/gold-standard-isolate.png',
    alt: 'Gold Standard 100% Isolate Bliss 5LB',
    label: { top: '100%', main: 'ISOLATE', sub: '5 lb / Bliss' },
  },
  {
    src: '/images/pack-triple.png',
    alt: 'Pack Triple Elite — 3 suplementos',
    label: { top: 'PACK', main: 'TRIPLE', sub: 'ISO + WPI + WHEY' },
  },
];

export default function Hero() {
  const { h, m, s } = useCountdown();
  const [slideIdx, setSlideIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  // Auto-advance every 5 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setSlideIdx(prev => (prev + 1) % heroSlides.length);
        setFade(true);
      }, 400);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const slide = heroSlides[slideIdx];

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg-grid" />
      <div className="hero-glow-red" />
      <div className="hero-glow-gold" />

      <div className="hero-inner container">
        {/* LEFT: Copy */}
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="badge-dot" />
            El Estándar de Oro en Proteína
          </div>
          <h1 className="hero-h1">
            Construye el cuerpo
            <span className="hero-h1-accent"> que te ganaste</span>
          </h1>
          <p className="hero-subtitle">
            <strong>24g de proteína pura</strong> para que tus músculos crezcan
            mientras otros descansan. El estándar de oro en recuperación,
            ahora en <span className="gold-text">Nutri Point</span>.
          </p>


          <div className="hero-countdown">
            <p className="countdown-label">⚡ ¡Adquiérelo antes de que se acabe la promoción!</p>
            <div className="countdown-timer">
              <div className="cunit">
                <span className="cnum">{h}</span>
                <span className="clbl">Horas</span>
              </div>
              <span className="csep">:</span>
              <div className="cunit">
                <span className="cnum">{m}</span>
                <span className="clbl">Min</span>
              </div>
              <span className="csep">:</span>
              <div className="cunit">
                <span className="cnum">{s}</span>
                <span className="clbl">Seg</span>
              </div>
            </div>
          </div>

          <div className="hero-cta-row">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg">
              ¡QUIERO MI PROMO! 🔥
            </a>
            <a href="#beneficios" className="btn-ghost">
              Ver beneficios ↓
            </a>
          </div>

          <div className="hero-trust-pills">
            <span className="pill">✓ Informed Choice</span>
            <span className="pill">✓ Envío mismo día</span>
            <span className="pill">✓ 100% Original</span>
          </div>
        </div>

        {/* RIGHT: Product Image Slideshow */}
        <div className="hero-visual">
          <div className="hero-product-glow" />
          <img
            key={slideIdx}
            src={slide.src}
            alt={slide.alt}
            className={`hero-product-img hero-img-fade ${fade ? 'hero-img-visible' : ''}`}
          />
          <div className="hero-label-badge">
            <span className="label-top">{slide.label.top}</span>
            <span className="label-main">{slide.label.main}</span>
            <span className="label-sub">{slide.label.sub}</span>
          </div>
          {/* Slide dots */}
          <div className="hero-slide-dots">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={`hero-slide-dot ${i === slideIdx ? 'hero-slide-dot-active' : ''}`}
                onClick={() => {
                  setFade(false);
                  setTimeout(() => { setSlideIdx(i); setFade(true); }, 300);
                }}
                aria-label={`Imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Descubre los beneficios</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}
