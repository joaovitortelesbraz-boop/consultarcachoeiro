import { insurance } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';

export function Insurance() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn className="insurance">
          <div className="insurance__copy">
            <p className="section__eyebrow">Atendimento</p>
            <h2 className="section__title">{insurance.title}</h2>
            <p className="section__lead">{insurance.description}</p>
            <a
              className="btn btn--primary"
              href={getWhatsAppUrl({ type: 'insurance' })}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar atendimento
            </a>
          </div>

          <div className="insurance__logos" aria-label="Placeholders de convênios">
            {insurance.placeholders.map((name) => (
              <div key={name} className="insurance__logo">
                {name}
              </div>
            ))}
            <p className="insurance__note">{insurance.note}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
