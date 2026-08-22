import { clinic } from '../data';
import { FadeIn } from './FadeIn';

export function About() {
  return (
    <section id="clinica" className="section section--alt">
      <div className="container about">
        <FadeIn className="about__media">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
            alt="Ambiente moderno de clínica de saúde"
            loading="lazy"
            width={720}
            height={540}
          />
        </FadeIn>

        <FadeIn className="about__content" delay={80}>
          <p className="section__eyebrow">A Clínica</p>
          <h2 className="section__title">Saúde, cuidado e proximidade</h2>
          <p className="section__lead">{clinic.about}</p>

          <div className="about__stats" aria-label="Indicadores demonstrativos">
            <div>
              <strong>{clinic.stats.specialties}</strong>
            </div>
            <div>
              <strong>{clinic.stats.professionals}</strong>
            </div>
            <div>
              <strong>{clinic.stats.appointments}</strong>
            </div>
          </div>
          <p className="about__note">{clinic.stats.note}</p>
        </FadeIn>
      </div>
    </section>
  );
}
