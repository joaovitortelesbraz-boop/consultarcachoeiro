import { Link } from 'react-router-dom';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';

export function ContactCTA() {
  return (
    <section id="contato" className="contact-cta">
      <div className="container">
        <FadeIn className="contact-cta__inner">
          <h2>Cuide da sua saúde. Fale com a ConsultaR.</h2>
          <p>Nossa equipe está pronta para ajudar você a encontrar o atendimento que precisa.</p>
          <div className="contact-cta__actions">
            <a className="btn btn--primary" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              Agendar pelo WhatsApp
            </a>
            <Link className="btn btn--secondary" to="/especialidades">
              Ver especialidades
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
