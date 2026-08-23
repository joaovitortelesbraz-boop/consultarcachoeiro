import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

export function WhatsAppFloat() {
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = setInterval(() => {
      setPulsing(true);
      const stop = setTimeout(() => setPulsing(false), 1200);
      return () => clearTimeout(stop);
    }, 14000);

    return () => clearInterval(interval);
  }, []);

  return (
    <a
      className={`whatsapp-float ${pulsing ? 'is-pulsing' : ''}`.trim()}
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
