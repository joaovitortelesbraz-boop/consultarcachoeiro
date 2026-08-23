import { Link } from 'react-router-dom';
import { clinic, heroTrust } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__brand">ConsultaR</p>
          <p className="section__eyebrow">{clinic.yearsNote}</p>
          <h1 className="hero__title">{clinic.tagline}</h1>
          <p className="hero__text">{clinic.description}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              Agendar consulta
            </a>
            <Link className="btn btn--secondary" to="/especialidades">
              Conhecer especialidades
            </Link>
          </div>
          <ul className="hero__trust">
            {heroTrust.map((item) => (
              <li key={item.id}>
                <span className="hero__trust-icon">
                  <Icon name={item.icon} size={16} />
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
            alt="Profissional de saúde em atendimento humanizado"
            width={720}
            height={900}
            fetchPriority="high"
          />
          <div className="hero__accent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
