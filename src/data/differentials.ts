export type Differential = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const differentials: Differential[] = [
  {
    id: 'humanizado',
    title: 'Atendimento humanizado',
    description: 'Um cuidado próximo e focado nas necessidades de cada paciente.',
    icon: 'hand-heart',
  },
  {
    id: 'especialidades',
    title: 'Diversas especialidades',
    description: 'Mais facilidade para encontrar diferentes profissionais em um único lugar.',
    icon: 'layers',
  },
  {
    id: 'estrutura',
    title: 'Estrutura moderna',
    description: 'Um ambiente pensado para oferecer conforto e segurança.',
    icon: 'building-2',
  },
  {
    id: 'agendamento',
    title: 'Agendamento fácil',
    description: 'Entre em contato rapidamente e escolha o melhor horário para sua consulta.',
    icon: 'calendar-check',
  },
];

export const heroTrust = [
  { id: '1', label: 'Atendimento humanizado', icon: 'heart' },
  { id: '2', label: 'Diversas especialidades', icon: 'layers' },
  { id: '3', label: 'Agendamento fácil', icon: 'calendar-check' },
];
