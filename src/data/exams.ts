export type Exam = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
};

/**
 * Exames demonstrativos.
 * A relação definitiva deverá ser atualizada conforme os serviços oficiais da clínica.
 */
export const exams: Exam[] = [
  {
    id: 'eletrocardiograma',
    name: 'Eletrocardiograma',
    slug: 'eletrocardiograma',
    description: 'Avaliação da atividade elétrica do coração de maneira simples e segura.',
    icon: 'activity',
  },
  {
    id: 'ultrassonografia',
    name: 'Ultrassonografia',
    slug: 'ultrassonografia',
    description: 'Exame de imagem utilizado na avaliação de diferentes órgãos e estruturas.',
    icon: 'scan',
  },
  {
    id: 'avaliacao-cardiologica',
    name: 'Avaliação cardiológica',
    slug: 'avaliacao-cardiologica',
    description: 'Acompanhamento para prevenção e investigação da saúde cardiovascular.',
    icon: 'heart',
  },
  {
    id: 'check-up',
    name: 'Check-up',
    slug: 'check-up',
    description: 'Avaliação preventiva personalizada de acordo com cada paciente.',
    icon: 'clipboard-check',
  },
];

export const examsDisclaimer =
  'Lista demonstrativa — a relação definitiva de exames será atualizada conforme os serviços oficiais da clínica.';
