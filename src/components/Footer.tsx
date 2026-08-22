import { Link, useLocation } from 'react-router-dom';
import { clinic, navItems } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

export function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>{clinic.description}</p>
        </div>

        <div>
          <h3>Navegação</h3>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={resolveHref(item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contato</h3>
          <ul>
            <li>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp: {clinic.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={clinic.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram: {clinic.contact.instagram}
              </a>
            </li>
            <li>{clinic.address.full}</li>
            <li>
              {clinic.contact.hours}
              <span className="footer__hint"> — {clinic.contact.hoursNote}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <div className="footer__legal">
          <Link to="/privacidade">Política de Privacidade</Link>
          <Link to="/termos">Termos de Uso</Link>
        </div>
        <p className="footer__demo">{clinic.demoDisclaimer}</p>
        <p className="footer__credit">
          Desenvolvido por{' '}
          <a href={clinic.developer.url}>{clinic.developer.name}</a>
        </p>
      </div>
    </footer>
  );
}
