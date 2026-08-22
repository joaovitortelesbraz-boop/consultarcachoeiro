import { clinic } from './clinic';
import { differentials, heroTrust } from './differentials';
import { doctors, type Doctor } from './doctors';
import { exams, examsDisclaimer } from './exams';
import { faq } from './faq';
import { insurance, navItems } from './nav';
import { specialties, specialtySearchHints } from './specialties';
import { testimonials, testimonialsDisclaimer } from './testimonials';

export {
  clinic,
  differentials,
  doctors,
  exams,
  examsDisclaimer,
  faq,
  heroTrust,
  insurance,
  navItems,
  specialties,
  specialtySearchHints,
  testimonials,
  testimonialsDisclaimer,
};
export type { Doctor };

export const siteData = {
  clinic,
  specialties,
  specialtySearchHints,
  doctors,
  exams,
  examsDisclaimer,
  insurance,
  testimonials,
  testimonialsDisclaimer,
  faq,
  differentials,
  heroTrust,
  navItems,
} as const;
