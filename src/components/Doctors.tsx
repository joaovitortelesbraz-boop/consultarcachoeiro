import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { doctors, type Doctor } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { FadeIn } from './FadeIn';

export function Doctors() {
  const [selected, setSelected] = useState<Doctor | null>(null);

  return (
    <section id="profissionais" className="section">
      <div className="container">
        <FadeIn className="section__head">
          <p className="section__eyebrow">Profissionais</p>
          <h2 className="section__title">Conheça alguns dos nossos profissionais</h2>
          <p className="section__lead">
            Perfis ilustrativos para demonstração. Nomes, CRM e fotos não representam profissionais
            reais da ConsultaR nesta versão.
          </p>
        </FadeIn>

        <div className="grid grid--4">
          {doctors.map((doctor, index) => (
            <FadeIn key={doctor.id} className="card doctor-card" delay={index * 50}>
              <div className="doctor-card__photo">
                <img src={doctor.photo} alt={`Foto ilustrativa — ${doctor.name}`} loading="lazy" width={400} height={480} />
              </div>
              <div className="doctor-card__body">
                <h3>{doctor.name}</h3>
                <p className="doctor-card__spec">{doctor.specialty}</p>
                <p className="doctor-card__crm">{doctor.crm} · demonstrativo</p>
                <div className="doctor-card__actions">
                  <button type="button" className="btn btn--secondary" onClick={() => setSelected(doctor)}>
                    Ver perfil
                  </button>
                  <a
                    className="btn btn--primary"
                    href={getWhatsAppUrl({ type: 'doctor', name: doctor.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {selected && <DoctorModal doctor={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function DoctorModal({ doctor, onClose }: { doctor: Doctor; onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Fechar">
          <X size={20} />
        </button>
        <div className="modal__grid">
          <img src={doctor.photo} alt={`Foto ilustrativa — ${doctor.name}`} loading="lazy" />
          <div>
            <p className="section__eyebrow">Perfil demonstrativo</p>
            <h3 id={titleId}>{doctor.name}</h3>
            <p className="doctor-card__spec">{doctor.specialty}</p>
            <p className="doctor-card__crm">{doctor.crm}</p>
            <p className="modal__bio">{doctor.bio}</p>

            <h4>Áreas de atuação</h4>
            <ul className="modal__list">
              {doctor.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>

            <h4>Formação</h4>
            <ul className="modal__list">
              {doctor.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              className="btn btn--primary"
              href={getWhatsAppUrl({ type: 'doctor', name: doctor.name })}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar consulta
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
