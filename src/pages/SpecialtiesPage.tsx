import { Specialties } from '../components/Specialties';
import { clinic } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SpecialtiesPage() {
  useDocumentMeta(
    `Especialidades | ${clinic.fullName}`,
    'Seleção demonstrativa para este protótipo. Os serviços oficiais poderão ser atualizados facilmente nesta estrutura.',
  );

  return (
    <main>
      <Specialties variant="full" />
    </main>
  );
}
