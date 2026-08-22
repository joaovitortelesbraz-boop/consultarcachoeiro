export type Testimonial = {
  id: string;
  name: string;
  text: string;
  isDemo: true;
};

/** Depoimentos ilustrativos — não são avaliações reais de pacientes. */
export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Maria',
    text: 'Atendimento excelente e equipe muito atenciosa.',
    isDemo: true,
  },
  {
    id: '2',
    name: 'Fernanda',
    text: 'Consegui encontrar o profissional que precisava e fui muito bem recebida.',
    isDemo: true,
  },
  {
    id: '3',
    name: 'Carlos',
    text: 'Ambiente organizado e atendimento rápido.',
    isDemo: true,
  },
];

export const testimonialsDisclaimer =
  'Depoimentos demonstrativos para apresentação do protótipo.';
