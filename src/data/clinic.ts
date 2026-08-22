/**
 * Configuração central da clínica.
 * Substitua estes valores pelos dados oficiais quando disponíveis.
 */
export const clinic = {
  name: 'ConsultaR',
  fullName: 'ConsultaR Cachoeiro',
  tagline: 'Cuidar da sua saúde pode ser mais simples.',
  description:
    'Consultas, especialidades e exames reunidos em um ambiente pensado para cuidar de você e da sua família.',
  about:
    'Na ConsultaR, acreditamos que cuidar da saúde deve ser uma experiência simples, acolhedora e acessível. Nossa proposta é reunir profissionais de diferentes áreas em um ambiente preparado para atender cada paciente com atenção e cuidado.',
  yearsNote: 'Há mais de 3 anos cuidando da sua saúde',
  isDemo: true,
  demoDisclaimer:
    'Protótipo demonstrativo — informações, profissionais, especialidades e serviços desta versão podem ser ilustrativos.',
  demoDisclaimerShort:
    'Protótipo demonstrativo — informações e profissionais exibidos nesta versão são ilustrativos.',
  stats: {
    specialties: '+10 especialidades',
    professionals: '+15 profissionais',
    appointments: '+5.000 atendimentos',
    note: 'Números demonstrativos — placeholders para a versão oficial.',
  },
  contact: {
    whatsapp: '552899799180',
    whatsappDisplay: '(28) 9979-9180',
    instagram: '@consultarcachoeiro',
    instagramUrl: 'https://www.instagram.com/consultarcachoeiro/',
    email: '', // preencher com e-mail oficial quando disponível
    hours: 'Segunda a Sexta, 8h às 18h',
    hoursNote: 'Horário demonstrativo — confirme com a clínica.',
  },
  address: {
    street: 'Rua Anna Machado, 17',
    neighborhood: 'Sumaré',
    city: 'Cachoeiro de Itapemirim',
    state: 'ES',
    zip: '29304-508',
    full: 'Rua Anna Machado, 17 — Sumaré, Cachoeiro de Itapemirim – ES',
    mapsQuery: 'Rua Anna Machado, 17, Sumaré, Cachoeiro de Itapemirim, ES',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Anna+Machado+17+Sumar%C3%A9+Cachoeiro+de+Itapemirim+ES',
    embedUrl:
      'https://www.google.com/maps?q=Rua+Anna+Machado,+17,+Sumar%C3%A9,+Cachoeiro+de+Itapemirim+-+ES&output=embed',
  },
  seo: {
    title: 'ConsultaR | Clínica em Cachoeiro de Itapemirim',
    description:
      'Conheça a ConsultaR em Cachoeiro de Itapemirim. Encontre especialidades, profissionais e informações para cuidar da sua saúde.',
    url: 'https://consultarcachoeiro.com.br',
    ogImage: '/images/og-cover.svg',
  },
  developer: {
    name: 'TelesCode | Sistemas & Sites',
    url: '#',
  },
} as const;

export type Clinic = typeof clinic;
