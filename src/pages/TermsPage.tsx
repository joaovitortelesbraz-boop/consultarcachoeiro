import { Link } from 'react-router-dom';
import { clinic } from '../data';

export function TermsPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <p className="section__eyebrow">Documento</p>
        <h1>Termos de Uso</h1>
        <p>
          Este site é um protótipo demonstrativo criado para apresentar uma possível presença
          digital da {clinic.fullName}. Informações, profissionais, especialidades e serviços
          podem ser ilustrativos.
        </p>
        <h2>Uso do conteúdo</h2>
        <p>
          O conteúdo deste protótipo destina-se à demonstração comercial e não substitui
          orientação médica, diagnóstico ou atendimento presencial.
        </p>
        <h2>Agendamentos</h2>
        <p>
          Solicitações enviadas por WhatsApp estão sujeitas à confirmação da equipe da clínica,
          disponibilidade de horários e regras de atendimento vigentes.
        </p>
        <h2>Atualizações</h2>
        <p>
          Estes termos poderão ser atualizados quando o projeto for convertido em site oficial
          com informações confirmadas.
        </p>
        <Link className="btn btn--secondary" to="/">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
