import { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    q: "¿Cuánto whey debería tomar por día?",
    a: "La dosis recomendada es 1 scoop (30g) después del entrenamiento o como complemento proteico durante el día. Puedes tomar hasta 2 scoops diarios dependiendo de tus metas y tu ingesta de proteína en la dieta."
  },
  {
    q: "¿La Gold Standard sirve para bajar de peso?",
    a: "Sí. Al ser alta en proteína y baja en carbohidratos y grasas, te ayuda a mantener masa muscular mientras reduces calorías. Es ideal para recomposición corporal."
  },
  {
    q: "¿Se puede mezclar solo con agua?",
    a: "Absolutamente. La Gold Standard 100% Whey se disuelve perfectamente en 180–240ml de agua fría sin grumos. También puedes mezclarla con leche para más cremosidad y calorías."
  },
  {
    q: "¿Contiene alérgenos?",
    a: "Contiene leche y soja. Si eres intolerante a la lactosa, es mejor consultar con tu médico, aunque la mayoría de usuarios intolerantes la toleran bien por su proceso de aislado de suero."
  },
  {
    q: "¿Cuánto demora el envío y qué métodos de pago aceptan?",
    a: "El envío es el mismo día si realizas tu pedido antes de las 3pm. Aceptamos transferencia bancaria, Yape, Plin y contra entrega en Lima. Escríbenos por WhatsApp para coordinar tu entrega."
  },
  {
    q: "¿El Shaker del pack es gratis de verdad?",
    a: "¡Sí! Por tiempo limitado, cada compra del pack Gold Standard 5lb incluye un shaker premium de regalo, sin costo adicional. Escríbenos antes de que se acaben las unidades."
  }
];

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'faq-open' : ''}`} onClick={onToggle}>
      <div className="faq-header">
        <span className="faq-question">{q}</span>
        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
      </div>
      <div className="faq-body">
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (i) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section className="faq section-padding" id="faq">
      <div className="container">
        <div className="section-divider" />
        <p className="section-label">Preguntas Frecuentes</p>
        <h2>Tenemos las <span className="gold-text">Respuestas</span></h2>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={openIdx === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
