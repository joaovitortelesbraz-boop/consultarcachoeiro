import { Link } from 'react-router-dom';
import { clinic } from '../data';

export function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <p className="section__eyebrow">Documento</p>
        <h1>Política de Privacidade</h1>
        <p>
          Esta é uma versão demonstrativa da Política de Privacidade do protótipo do site da{' '}
          {clinic.fullName}. O conteúdo abaixo é ilustrativo e deverá ser revisado juridicamente
          antes de uma publicação oficial.
        </p>
        <h2>Dados coletados</h2>
        <p>
          Em uma versão oficial, poderemos tratar dados fornecidos voluntariamente pelo visitante
          ao entrar em contato por WhatsApp, formulários ou canais oficiais da clínica.
        </p>
        <h2>Finalidade</h2>
        <p>
          Os dados poderão ser utilizados para responder solicitações, agendar atendimentos e
          melhorar a experiência de comunicação com a clínica.
        </p>
        <h2>Contato</h2>
        <p>
          Para questões sobre privacidade nesta demonstração, utilize o WhatsApp disponível no
          site ou o Instagram {clinic.contact.instagram}.
        </p>
        <Link className="btn btn--secondary" to="/">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
