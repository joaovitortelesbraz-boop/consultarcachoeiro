import { testimonials, testimonialsDisclaimer } from '../data';
import { FadeIn } from './FadeIn';

export function Testimonials() {
  return (
    <section className="section section--alt">
      <div className="container">
        <FadeIn className="section__head section__head--center">
          <p className="section__eyebrow">Depoimentos</p>
          <h2 className="section__title">Quem cuida da saúde com a gente recomenda</h2>
          <p className="section__lead">{testimonialsDisclaimer}</p>
        </FadeIn>

        <div className="grid grid--3">
          {testimonials.map((item, index) => (
            <FadeIn key={item.id} className="card testimonial-card" delay={index * 60}>
              <blockquote>
                <p>“{item.text}”</p>
                <footer>{item.name}</footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
