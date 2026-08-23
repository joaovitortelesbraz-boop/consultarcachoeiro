import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faq } from '../data';
import { FadeIn } from './FadeIn';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id ?? null);

  return (
    <section className="section">
      <div className="container faq">
        <FadeIn className="section__head">
          <p className="section__eyebrow">FAQ</p>
          <h2 className="section__title">Perguntas frequentes</h2>
        </FadeIn>

        <div className="faq__list">
          {faq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <FadeIn key={item.id} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    {item.question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__panel">
                  <div className="faq__answer" aria-hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
