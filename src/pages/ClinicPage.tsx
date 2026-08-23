import { About } from '../components/About';
import { Differentials } from '../components/Differentials';
import { Insurance } from '../components/Insurance';
import { Testimonials } from '../components/Testimonials';
import { clinic } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ClinicPage() {
  useDocumentMeta(`A Clínica | ${clinic.fullName}`, clinic.about);

  return (
    <main>
      <About />
      <Differentials />
      <Insurance />
      <Testimonials />
    </main>
  );
}
