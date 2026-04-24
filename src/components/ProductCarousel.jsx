import { useState, useRef } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCarousel.css';

const WA_BASE = 'https://wa.me/51975262030?text=';

const products = [
  {
    id: 3,
    sku: '3201',
    name: 'Gold Standard 100% Whey 5LB — Optimum Nutrition',
    image: '/images/whey-product.png',
    priceOld: 399,
    priceCurrent: 329,
    discount: 18,
    badge: '🏆 MÁS VENDIDO',
    badgeClass: 'badge-green',
    description:
      '24g de proteína y 5.5g de BCAAs para ganar músculo y recuperarte rápido. Fórmula confiable con 73 porciones de calidad premium.',
    highlights: [
      '24g proteína Whey por porción',
      '73 porciones por tarro 5LB',
      '5.5g BCAAs naturales',
      'Certificado Informed Choice',
    ],
    waText: 'Hola%20Nutri%20Point!%20Quiero%20el%20Gold%20Standard%20100%25%20Whey%205LB',
  },
  {
    id: 1,
    sku: '5380',
    name: 'ISO Cool 5 LB + Creatina Fruit Punch 300g',
    image: '/images/iso-cool-creatina.png',
    priceOld: 698,
    priceCurrent: 499,
    discount: 29,
    badge: '🔥 COMBO IDEAL',
    badgeClass: 'badge-red',
    description:
      'Proteína limpia de rápida absorción para definición y fácil digestión. Creatina que potencia fuerza, rendimiento y recuperación.',
    highlights: [
      '23g proteína aislada por porción',
      'Creatina monohidratada 100% micronizada',
      'Cero azúcar · Cero grasa',
      'Combo fuerza + definición',
    ],
    waText: 'Hola%20Nutri%20Point!%20Quiero%20el%20combo%20ISO%20Cool%205LB%20%2B%20Creatina%20Fruit%20Punch',
  },
  {
    id: 2,
    sku: '4617',
    name: 'Gold Standard 100% Isolate Bliss 5LB — Optimum Nutrition',
    image: '/images/gold-standard-isolate.png',
    priceOld: 529,
    priceCurrent: 469,
    discount: 11,
    badge: '⭐ INFORMED CHOICE',
    badgeClass: 'badge-gold',
    description:
      'Suero hidrolizado y aislado para máxima absorción y fácil digestión. Baja en azúcar, sin gluten ni lactosa, con calidad certificada.',
    highlights: [
      '25g proteína aislada por servicio',
      '5.5g BCAAs para recuperación',
      'Libre de gluten y lactosa',
      'Certificación Informed Choice',
    ],
    waText: 'Hola%20Nutri%20Point!%20Quiero%20el%20Gold%20Standard%20100%25%20Isolate%205LB',
  },
];

export default function ProductCarousel() {
  const [current, setCurrent] = useState(0);
  const [added, setAdded] = useState(false);
  const startX = useRef(null);
  const startY = useRef(null);
  const { addItem } = useCart();

  const prev = () => { setCurrent((c) => (c - 1 + products.length) % products.length); setAdded(false); };
  const next = () => { setCurrent((c) => (c + 1) % products.length); setAdded(false); };

  // Touch swipe support
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = startX.current - e.changedTouches[0].clientX;
    const dy = Math.abs(startY.current - e.changedTouches[0].clientY);
    if (Math.abs(dx) > 40 && Math.abs(dx) > dy) {
      dx > 0 ? next() : prev();
    }
    startX.current = null;
    startY.current = null;
  };

  const p = products[current];

  const handleAddToCart = () => {
    addItem({ id: p.id, name: p.name, image: p.image, price: p.priceCurrent });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="product-carousel section-padding" id="productos">
      <div className="container">
        <div className="section-divider" />
        <p className="section-label">Nuestros Productos Destacados</p>
        <h2>Elige Tu <span className="red-text">Suplemento</span></h2>

        <div
          className="pc-slider"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Nav prev */}
          <button className="pc-nav pc-nav-prev" onClick={prev} aria-label="Anterior">
            <span>‹</span>
          </button>

          <div className="pc-card" key={p.id}>
            {/* Badge */}
            <div className={`pc-badge ${p.badgeClass}`}>{p.badge}</div>

            <div className="pc-inner">
              {/* Image */}
              <div className="pc-img-wrap">
                <img src={p.image} alt={p.name} className="pc-img" />
                <div className="pc-discount-tag">-{p.discount}%</div>
              </div>

              {/* Info */}
              <div className="pc-info">
                <p className="pc-sku">SKU: {p.sku}</p>
                <h3 className="pc-name">{p.name}</h3>
                <p className="pc-desc">{p.description}</p>

                <ul className="pc-highlights">
                  {p.highlights.map((h, i) => (
                    <li key={i}><span className="pc-check">✓</span>{h}</li>
                  ))}
                </ul>

                <div className="pc-price-row">
                  <span className="pc-price-old">S/ {p.priceOld.toLocaleString()}.00</span>
                  <span className="pc-price-current">S/ {p.priceCurrent.toLocaleString()}.00</span>
                  <span className="pc-save-badge">AHORRAS S/ {p.priceOld - p.priceCurrent}</span>
                </div>

                {/* CTA row: WA button + Add to cart */}
                <div className="pc-cta-row">
                  <a
                    href={`${WA_BASE}${p.waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp pc-cta"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    📲 Pedir por WhatsApp
                  </a>

                  {/* Add to cart button */}
                  <button
                    className={`pc-add-cart ${added ? 'pc-add-cart-done' : ''}`}
                    onClick={handleAddToCart}
                    aria-label="Agregar al carrito"
                    title="Agregar al carrito"
                  >
                    {added ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                        <span className="pc-add-label">+</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Nav next */}
          <button className="pc-nav pc-nav-next" onClick={next} aria-label="Siguiente">
            <span>›</span>
          </button>
        </div>

        {/* Dots + counter */}
        <div className="pc-dots">
          {products.map((_, i) => (
            <button
              key={i}
              className={`pc-dot ${i === current ? 'pc-dot-active' : ''}`}
              onClick={() => { setCurrent(i); setAdded(false); }}
              aria-label={`Producto ${i + 1}`}
            />
          ))}
        </div>
        <p className="pc-counter">{current + 1} / {products.length}</p>
      </div>
    </section>
  );
}
