import { About } from '../components/About';
import { ContactCTA } from '../components/ContactCTA';
import { Differentials } from '../components/Differentials';
import { Doctors } from '../components/Doctors';
import { Exams } from '../components/Exams';
import { FAQ } from '../components/FAQ';
import { Hero } from '../components/Hero';
import { Insurance } from '../components/Insurance';
import { Location } from '../components/Location';
import { SearchBar } from '../components/SearchBar';
import { Specialties } from '../components/Specialties';
import { Testimonials } from '../components/Testimonials';

export function HomePage() {
  return (
    <main>
      <Hero />
      <SearchBar />
      <Specialties />
      <Doctors />
      <Exams />
      <Differentials />
      <About />
      <Insurance />
      <Testimonials />
      <FAQ />
      <Location />
      <ContactCTA />
    </main>
  );
}
