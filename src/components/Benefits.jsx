import { useRef } from 'react';
import { Dumbbell, Zap, Droplets, Star, Shield } from 'lucide-react';
import './Benefits.css';

const benefits = [
  {
    Icon: Dumbbell,
    title: "Músculo Real",
    desc: "👉 Ganancia muscular magra sin grasa",
    stat: "24g",
    statLabel: "Proteína"
  },
  {
    Icon: Zap,
    title: "Recuperación Pro",
    desc: "👉 Recuperación rápida y menos fatiga muscular",
    stat: "5.5g",
    statLabel: "BCAAs"
  },
  {
    Icon: Droplets,
    title: "Digestión Ligera",
    desc: "👉 Fácil digestión y absorción sin molestias",
    stat: "WPI",
    statLabel: "Aislado"
  },
  {
    Icon: Star,
    title: "Sabor Épico",
    desc: "👉 Sabor premium suave y fácil de mezclar",
    stat: "#1",
    statLabel: "Sabor"
  },
  {
    Icon: Shield,
    title: "100% Certificado",
    desc: "👉  Calidad certificada libre de sustancias prohibidas",
    stat: "IC",
    statLabel: "Certified"
  }
];

export default function Benefits() {
  const trackRef = useRef(null);
  const startX = useRef(null);

  const onTouchStart = (e) => { startX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (startX.current === null) return;
    const diff = startX.current - e.changedTouches[0].clientX;
    const track = trackRef.current;
    if (track && Math.abs(diff) > 10) {
      track.scrollBy({ left: diff > 0 ? 220 : -220, behavior: 'smooth' });
    }
    startX.current = null;
  };

  return (
    <section className="benefits section-padding" id="beneficios">
      <div className="container">
        <div className="section-divider" />
        <p className="section-label">¿Por qué elegir Gold Standard?</p>
        <h2>El Estándar de Oro en <span className="red-text">Proteína</span></h2>
        <div
          className="benefits-grid"
          ref={trackRef}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {benefits.map(({ Icon, title, desc, stat, statLabel }, i) => (
            <div className="benefit-card" key={i}>
              <div className="benefit-stat">
                <span className="stat-value">{stat}</span>
                <span className="stat-label">{statLabel}</span>
              </div>
              <div className="benefit-icon-wrap">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="benefit-title">{title}</h3>
              <p className="benefit-desc">{desc}</p>
            </div>
          ))}
        </div>
        {/* Mobile scroll indicator */}
        <div className="benefits-scroll-hint">
          <span>← Desliza para ver más →</span>
        </div>
      </div>
    </section>
  );
}
