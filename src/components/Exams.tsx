import { exams, examsDisclaimer } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';
import { Icon } from './Icon';

export function Exams() {
  return (
    <section id="exames" className="section section--alt">
      <div className="container">
        <FadeIn className="section__head">
          <p className="section__eyebrow">Exames</p>
          <h2 className="section__title">Exames e cuidados em um só lugar</h2>
          <p className="section__lead">{examsDisclaimer}</p>
        </FadeIn>

        <div className="grid grid--2">
          {exams.map((exam, index) => (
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
                  Solicitar informações →
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
