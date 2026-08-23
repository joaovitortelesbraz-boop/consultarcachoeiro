import { ContactCTA } from '../components/ContactCTA';
import { FAQ } from '../components/FAQ';
import { Location } from '../components/Location';
import { clinic } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ContactPage() {
  useDocumentMeta(`Contato | ${clinic.fullName}`, `${clinic.address.full}. ${clinic.contact.hours}.`);

  return (
    <main>
      <Location />
      <FAQ />
      <ContactCTA />
    </main>
  );
}
