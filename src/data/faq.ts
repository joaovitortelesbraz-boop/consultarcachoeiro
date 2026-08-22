export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    id: 'agendar',
    question: 'Como faço para agendar uma consulta?',
    answer:
      'Você pode entrar em contato diretamente com nossa equipe através do WhatsApp.',
  },
  {
    id: 'convenios',
    question: 'A clínica atende convênios?',
    answer:
      'A disponibilidade pode variar conforme profissional, especialidade ou procedimento. Consulte nossa equipe.',
  },
  {
    id: 'chegar',
    question: 'Preciso chegar antes da consulta?',
    answer:
      'Recomendamos chegar alguns minutos antes para realizar seu cadastro e atendimento com tranquilidade.',
  },
  {
    id: 'documentos',
    question: 'Quais documentos devo levar?',
    answer:
      'Documento de identificação, cartão do convênio quando aplicável e exames anteriores relacionados ao atendimento.',
  },
];
