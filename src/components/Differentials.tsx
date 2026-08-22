import { differentials } from '../data';
import { FadeIn } from './FadeIn';
import { Icon } from './Icon';

export function Differentials() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn className="section__head section__head--center">
          <p className="section__eyebrow">Diferenciais</p>
          <h2 className="section__title">Por que escolher a ConsultaR?</h2>
        </FadeIn>

        <div className="grid grid--4">
          {differentials.map((item, index) => (
            <FadeIn key={item.id} className="card diff-card" delay={index * 40}>
              <span className="diff-card__icon">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
