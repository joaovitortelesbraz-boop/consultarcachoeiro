export type Specialty = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  featured: boolean;
};

/**
 * Especialidades demonstrativas.
 * Substitua pelos serviços oficiais da clínica sem alterar os componentes.
 */
export const specialties: Specialty[] = [
  {
    id: 'cardiologia',
    name: 'Cardiologia',
    slug: 'cardiologia',
    shortDescription: 'Cuidado com o coração e prevenção cardiovascular.',
    icon: 'heart-pulse',
    featured: true,
  },
  {
    id: 'pediatria',
    name: 'Pediatria',
    slug: 'pediatria',
    shortDescription: 'Acompanhamento da saúde infantil com atenção e acolhimento.',
    icon: 'baby',
    featured: true,
  },
  {
    id: 'ginecologia',
    name: 'Ginecologia',
    slug: 'ginecologia',
    shortDescription: 'Saúde da mulher em todas as fases da vida.',
    icon: 'flower-2',
    featured: true,
  },
  {
    id: 'dermatologia',
    name: 'Dermatologia',
    slug: 'dermatologia',
    shortDescription: 'Cuidados com a pele, cabelos e unhas.',
    icon: 'sparkles',
    featured: true,
  },
  {
    id: 'ortopedia',
    name: 'Ortopedia',
    slug: 'ortopedia',
    shortDescription: 'Avaliação de ossos, articulações e movimentos.',
    icon: 'bone',
    featured: true,
  },
  {
    id: 'clinica-geral',
    name: 'Clínica Geral',
    slug: 'clinica-geral',
    shortDescription: 'Atendimento completo para o dia a dia da sua saúde.',
    icon: 'stethoscope',
    featured: true,
  },
  {
    id: 'nutricao',
    name: 'Nutrição',
    slug: 'nutricao',
    shortDescription: 'Orientação alimentar personalizada e equilibrada.',
    icon: 'apple',
    featured: true,
  },
  {
    id: 'psicologia',
    name: 'Psicologia',
    slug: 'psicologia',
    shortDescription: 'Apoio emocional com escuta e acompanhamento profissional.',
    icon: 'brain',
    featured: true,
  },
];

export const specialtySearchHints = [
  'Cardiologia',
  'Pediatria',
  'Dermatologia',
  'Eletrocardiograma',
];
