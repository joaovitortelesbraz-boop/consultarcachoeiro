import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { clinic, navItems } from '../data';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="header__brand" aria-label={`${clinic.name} — início`} onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav className="header__nav" aria-label="Principal">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`.trim()}
                to={item.href}
                end
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <a className="btn btn--primary header__cta" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              Agendar consulta
            </a>
            <button
              className="header__menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered as a sibling (not a header child) so header's own backdrop-filter
          never becomes its containing block, which would break this fixed panel. */}
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              className={({ isActive }) => `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`.trim()}
              to={item.href}
              end
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a
            className="btn btn--primary"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Agendar consulta
          </a>
        </nav>
      </div>
    </>
  );
}
