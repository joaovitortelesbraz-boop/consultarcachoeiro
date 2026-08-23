import { ContactCTA } from '../components/ContactCTA';
import { Doctors } from '../components/Doctors';
import { Exams } from '../components/Exams';
import { Hero } from '../components/Hero';
import { SearchBar } from '../components/SearchBar';
import { Specialties } from '../components/Specialties';
import { clinic } from '../data';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function HomePage() {
  useDocumentMeta(clinic.seo.title, clinic.seo.description);

  return (
    <main>
      <Hero />
      <SearchBar />
      <Specialties variant="teaser" />
      <Doctors variant="teaser" />
      <Exams variant="teaser" />
      <ContactCTA />
    </main>
  );
}
