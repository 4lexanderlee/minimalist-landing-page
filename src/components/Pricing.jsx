import './Pricing.css';

const WA_LINK = 'https://wa.me/51975262030?text=Hola%20Nutri%20Point!%20Quiero%20el%20Pack%20Triple%3A%20ISO%20Cool%205LB%20%2B%20Creatina%20Fruit%20Punch%20%2B%20Gold%20Standard%20Whey%205LB';

export default function Pricing() {
  return (
    <section className="pricing section-padding" id="oferta">
      <div className="container">
        <div className="section-divider" />
        <p className="section-label">Oferta por Tiempo Limitado</p>
        <h2>Consigue Tu <span className="gold-text">Pack Triple</span></h2>

        <div className="pricing-wrapper">
          <div className="pricing-card">
            <div className="pricing-badge">🔥 MEJOR OFERTA</div>
            <div className="pricing-product">
              <img
                src="/images/pack-triple.png"
                alt="Pack Triple: ISO Cool 5LB + Creatina Fruit Punch + Gold Standard Whey 5LB"
                className="pricing-img"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <h3 className="pricing-title">Pack Triple Elite</h3>
            <p className="pricing-subtitle">ISO Cool · Creatina Fruit Punch · Gold Standard Whey</p>

            <div className="pricing-includes">
              <div className="include-item">
                <span className="check">✓</span>
                <span>ISO Cool 5LB — 23g proteína aislada, cero azúcar</span>
              </div>
              <div className="include-item">
                <span className="check">✓</span>
                <span>Creatina Monohidratada Fruit Punch 300g micronizada</span>
              </div>
              <div className="include-item">
                <span className="check">✓</span>
                <span>Gold Standard 100% Whey 5LB — 24g proteína, 73 porciones</span>
              </div>
              <div className="include-item include-free">
                <span className="check check-gold">★</span>
                <span><strong>Shaker Premium de Regalo</strong></span>
              </div>
              <div className="include-item">
                <span className="check">✓</span>
                <span>Certificado Informed Choice · Alta absorción y tolerancia</span>
              </div>
              <div className="include-item">
                <span className="check">✓</span>
                <span>Entrega el mismo día en Lima</span>
              </div>
            </div>

            <div className="pricing-price-block">
              <span className="price-old">S/ 1,626</span>
              <div className="price-current">
                <span className="price-currency">S/</span>
                <span className="price-number">1,197</span>
              </div>
              <span className="price-save">Ahorras S/ 429</span>
            </div>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg pricing-cta"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              📲 Pide el Pack y recibe hoy
            </a>

            <p className="pricing-guarantee">
              🔒 Pago seguro · Entrega garantizada · Sin riesgos
            </p>
          </div>

          <div className="pricing-side">
            <div className="side-card">
              <div className="side-icon">⚡</div>
              <h4>Despacho Express</h4>
              <p>Pedidos antes de las 3pm → entrega el mismo día en Lima Metropolitana.</p>
            </div>
            <div className="side-card">
              <div className="side-icon">💬</div>
              <h4>Asesoría Incluida</h4>
              <p>Nuestro equipo te guía sobre dosis, horarios y combinaciones de los tres suplementos según tu meta.</p>
            </div>
            <div className="side-card">
              <div className="side-icon">🏅</div>
              <h4>100% Original</h4>
              <p>Productos auténticos con código de verificación Informed Choice — calidad garantizada.</p>
            </div>
            <div className="side-card side-card-highlight">
              <div className="side-icon">💪</div>
              <h4>El Pack Completo</h4>
              <p>ISO Cool + Creatina + Gold Standard Whey: la fórmula definitiva para <strong>fuerza, definición y recuperación</strong> en un solo pedido.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
