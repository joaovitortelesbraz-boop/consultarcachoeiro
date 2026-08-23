import { Exams } from '../components/Exams';
import { clinic, examsDisclaimer } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ExamsPage() {
  useDocumentMeta(`Exames | ${clinic.fullName}`, examsDisclaimer);

  return (
    <main>
      <Exams variant="full" />
    </main>
  );
}
