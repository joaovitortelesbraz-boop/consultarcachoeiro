export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  specialtyId: string;
  crm: string;
  photo: string;
  bio: string;
  areas: string[];
  education: string[];
  /** Dados demonstrativos — não representam profissionais reais da clínica. */
  isDemo: true;
};

/**
 * Profissionais ilustrativos para o protótipo.
 * Substitua pelos dados oficiais (nome, CRM, foto, bio) quando disponíveis.
 */
export const doctors: Doctor[] = [
  {
    id: 'mariana-alves',
    name: 'Dra. Mariana Alves',
    specialty: 'Cardiologia',
    specialtyId: 'cardiologia',
    crm: 'CRM-ES 00000',
    photo:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    bio: 'Profissional demonstrativa com foco em prevenção e acompanhamento cardiológico humanizado.',
    areas: ['Prevenção cardiovascular', 'Hipertensão', 'Avaliação de risco'],
    education: ['Formação demonstrativa em Medicina', 'Especialização ilustrativa em Cardiologia'],
    isDemo: true,
  },
  {
    id: 'rafael-martins',
    name: 'Dr. Rafael Martins',
    specialty: 'Ortopedia',
    specialtyId: 'ortopedia',
    crm: 'CRM-ES 00000',
    photo:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    bio: 'Perfil demonstrativo voltado ao cuidado ortopédico e orientação para recuperação segura.',
    areas: ['Joelho e ombro', 'Lesões esportivas', 'Dor articular'],
    education: ['Formação demonstrativa em Medicina', 'Especialização ilustrativa em Ortopedia'],
    isDemo: true,
  },
  {
    id: 'camila-ferreira',
    name: 'Dra. Camila Ferreira',
    specialty: 'Pediatria',
    specialtyId: 'pediatria',
    crm: 'CRM-ES 00000',
    photo:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80',
    bio: 'Exemplo ilustrativo de atendimento pediátrico acolhedor para crianças e famílias.',
    areas: ['Puericultura', 'Acompanhamento infantil', 'Orientação familiar'],
    education: ['Formação demonstrativa em Medicina', 'Especialização ilustrativa em Pediatria'],
    isDemo: true,
  },
  {
    id: 'ana-luiza-costa',
    name: 'Dra. Ana Luiza Costa',
    specialty: 'Dermatologia',
    specialtyId: 'dermatologia',
    crm: 'CRM-ES 00000',
    photo:
      'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    bio: 'Perfil demonstrativo para cuidados dermatológicos clínicos e preventivos.',
    areas: ['Dermatologia clínica', 'Acne e manchas', 'Cuidado preventivo da pele'],
    education: ['Formação demonstrativa em Medicina', 'Especialização ilustrativa em Dermatologia'],
    isDemo: true,
  },
];
