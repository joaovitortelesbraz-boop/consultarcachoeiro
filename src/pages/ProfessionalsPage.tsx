import { Doctors } from '../components/Doctors';
import { clinic } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProfessionalsPage() {
  useDocumentMeta(
    `Profissionais | ${clinic.fullName}`,
    'Perfis ilustrativos para demonstração. Nomes, CRM e fotos não representam profissionais reais da ConsultaR nesta versão.',
  );

  return (
    <main>
      <Doctors variant="full" />
    </main>
  );
}
