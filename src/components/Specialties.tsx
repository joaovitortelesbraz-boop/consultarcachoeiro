import { Link } from 'react-router-dom';
import { specialties } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';
import { Icon } from './Icon';

type Props = {
  variant?: 'full' | 'teaser';
};

export function Specialties({ variant = 'full' }: Props) {
  const items = variant === 'teaser' ? specialties.slice(0, 4) : specialties;

  return (
    <section id="especialidades" className="section section--alt">
      <div className="container">
        <FadeIn className="section__head">
          <p className="section__eyebrow">Especialidades</p>
          <h2 className="section__title">Especialidades para cuidar de você em todas as fases</h2>
          <p className="section__lead">
            Seleção demonstrativa para este protótipo. Os serviços oficiais poderão ser atualizados
            facilmente nesta estrutura.
          </p>
        </FadeIn>

        <div className="grid grid--4">
          {items.map((item, index) => (
            <FadeIn key={item.id} className="card specialty-card" delay={index * 40}>
              <span className="specialty-card__icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.name}</h3>
              <p>{item.shortDescription}</p>
              <a
                className="btn btn--ghost"
                href={getWhatsAppUrl({ type: 'specialty', name: item.name })}
                target="_blank"
                rel="noopener noreferrer"
              >
                Saiba mais <span className="btn__arrow">→</span>
              </a>
            </FadeIn>
          ))}
        </div>

        {variant === 'teaser' && (
          <div className="section__cta">
            <Link className="btn btn--secondary" to="/especialidades">
              Ver todas as especialidades
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
