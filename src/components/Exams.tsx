import { Link } from 'react-router-dom';
import { exams, examsDisclaimer } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';
import { Icon } from './Icon';

type Props = {
  variant?: 'full' | 'teaser';
};

export function Exams({ variant = 'full' }: Props) {
  const items = variant === 'teaser' ? exams.slice(0, 2) : exams;

  return (
    <section id="exames" className="section section--alt">
      <div className="container">
        <FadeIn className="section__head">
          <p className="section__eyebrow">Exames</p>
          <h2 className="section__title">Exames e cuidados em um só lugar</h2>
          <p className="section__lead">{examsDisclaimer}</p>
        </FadeIn>

        <div className="grid grid--2">
          {items.map((exam, index) => (
            <FadeIn key={exam.id} className="card exam-card" delay={index * 40}>
              <span className="exam-card__icon">
                <Icon name={exam.icon} />
              </span>
              <div>
                <h3>{exam.name}</h3>
                <p>{exam.description}</p>
                <a
                  className="btn btn--ghost"
                  href={getWhatsAppUrl({ type: 'exam', name: exam.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar informações <span className="btn__arrow">→</span>
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        {variant === 'teaser' && (
          <div className="section__cta">
            <Link className="btn btn--secondary" to="/exames">
              Ver todos os exames
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
