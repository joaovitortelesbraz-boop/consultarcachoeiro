export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'especialidades', label: 'Especialidades', href: '#especialidades' },
  { id: 'profissionais', label: 'Profissionais', href: '#profissionais' },
  { id: 'exames', label: 'Exames', href: '#exames' },
  { id: 'clinica', label: 'A Clínica', href: '#clinica' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export const insurance = {
  title: 'Convênios e atendimento particular',
  description:
    'Consulte nossa equipe para verificar disponibilidade de convênio de acordo com o profissional e procedimento desejado.',
  placeholders: ['Convênio A', 'Convênio B', 'Convênio C', 'Particular'],
  note: 'Logos genéricas — não representam convênios confirmados nesta versão.',
};
