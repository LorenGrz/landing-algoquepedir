import { Logo } from './Logo';
import { MAIN_ACTION, REPO_URL } from '../lib/site';

export const NAV = [
  { href: '#local', label: 'Panel del local' },
  { href: '#funciones', label: 'Funciones' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#stack', label: 'Stack' },
] as const;

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

// nav-centre: the words on the page axis, the logo on the left line, the main action on the right one.
export default function Nav() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Ir al contenido
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Principal">
          {NAV.map((item) => (
            <div className="nav__item" key={item.href}>
              <a className="nav__link" href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={REPO_URL}>
            {MAIN_ACTION}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
