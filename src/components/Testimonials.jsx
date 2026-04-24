import { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: "Carlos M.",
    role: "Cliente VIP",
    stars: 5,
    text: "Pasé de estancarme a ver resultados reales en 3 semanas. La mezcla es perfecta y el servicio de Nutri Point, impecable.",
    avatar: "C"
  },
  {
    name: "Valeria R.",
    role: "Entrenadora Personal",
    stars: 5,
    text: "Recomiendo Gold Standard a todos mis clientes. La recuperación post-entreno es increíble y el sabor Vanilla Ice Cream no tiene rival.",
    avatar: "V"
  },
  {
    name: "Diego S.",
    role: "Powerlifter Aficionado",
    stars: 5,
    text: "Probé muchas proteínas antes y ninguna se disuelve tan bien. Sin grumos, sin inflamación. Nutri Point es mi distribuidor de confianza.",
    avatar: "D"
  },
  {
    name: "Ana P.",
    role: "Crossfitter",
    stars: 5,
    text: "24g de proteína real por servicio y sin sustancias prohibidas. Lo que necesitaba para mis competencias. 100% recomendada.",
    avatar: "A"
  }
];

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="star">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="testimonials section-padding" id="testimonios">
      <div className="container">
        <div className="section-divider" />
        <p className="section-label">Lo que dicen nuestros clientes</p>
        <h2>Resultados <span className="gold-text">Reales</span></h2>

        <div className="testimonials-slider">
          <button className="slider-btn slider-prev" onClick={prev} aria-label="Anterior">‹</button>

          <div className="testimonial-card">
            <div className="testimonial-quote">"</div>
            <div className="testimonial-avatar">{t.avatar}</div>
            <Stars count={t.stars} />
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </div>
          </div>

          <button className="slider-btn slider-next" onClick={next} aria-label="Siguiente">›</button>
        </div>

        <div className="slider-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === current ? 'dot-active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Ir al testimonio ${i + 1}`}
            />
          ))}
        </div>

        <div className="trust-badge">
          <div className="badge-icon">✓</div>
          <div className="badge-text">
            <strong>Informed Choice Certified</strong>
            <span>100% Libre de sustancias prohibidas — Testeado regularmente</span>
          </div>
        </div>
      </div>
    </section>
  );
}
