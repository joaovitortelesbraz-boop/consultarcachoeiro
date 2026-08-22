import { clinic } from '../data/clinic';

type WhatsAppContext =
  | { type: 'general' }
  | { type: 'specialty'; name: string }
  | { type: 'doctor'; name: string }
  | { type: 'exam'; name: string }
  | { type: 'insurance' }
  | { type: 'location' }
  | { type: 'custom'; message: string };

const messages = {
  general:
    'Olá! Vim pelo site da ConsultaR e gostaria de informações para agendar uma consulta.',
  specialty: (name: string) =>
    `Olá! Vim pelo site da ConsultaR e gostaria de informações sobre atendimento em ${name}.`,
  doctor: (name: string) =>
    `Olá! Vim pelo site da ConsultaR e gostaria de informações para agendar uma consulta com ${name}.`,
  exam: (name: string) =>
    `Olá! Vim pelo site da ConsultaR e gostaria de informações sobre ${name}.`,
  insurance:
    'Olá! Vim pelo site da ConsultaR e gostaria de consultar disponibilidade de atendimento/convênio.',
  location:
    'Olá! Vim pelo site da ConsultaR e gostaria de informações sobre localização e atendimento.',
} as const;

export function buildWhatsAppMessage(context: WhatsAppContext): string {
  switch (context.type) {
    case 'specialty':
      return messages.specialty(context.name);
    case 'doctor':
      return messages.doctor(context.name);
    case 'exam':
      return messages.exam(context.name);
    case 'insurance':
      return messages.insurance;
    case 'location':
      return messages.location;
    case 'custom':
      return context.message;
    default:
      return messages.general;
  }
}

export function getWhatsAppUrl(context: WhatsAppContext = { type: 'general' }): string {
  const phone = clinic.contact.whatsapp;
  const text = encodeURIComponent(buildWhatsAppMessage(context));
  return `https://wa.me/${phone}?text=${text}`;
}
