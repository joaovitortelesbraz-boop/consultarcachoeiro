import { clinic } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';

export function Location() {
  return (
    <section className="section section--alt">
      <div className="container location">
        <FadeIn className="location__copy">
          <p className="section__eyebrow">Localização</p>
          <h2 className="section__title">Estamos em Cachoeiro de Itapemirim</h2>
          <address>
            <strong>{clinic.address.street}</strong>
            <br />
            {clinic.address.neighborhood}
            <br />
            {clinic.address.city} – {clinic.address.state}
          </address>
          <div className="location__actions">
            <a
              className="btn btn--dark"
              href={clinic.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar
            </a>
            <a
              className="btn btn--primary"
              href={getWhatsAppUrl({ type: 'location' })}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar com a clínica
            </a>
          </div>
        </FadeIn>

        <FadeIn className="location__map" delay={80}>
          <iframe
            title="Mapa da ConsultaR Cachoeiro"
            src={clinic.address.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </FadeIn>
      </div>
    </section>
  );
}
