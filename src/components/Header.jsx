import { useEffect, useRef, useState } from 'react';
import { asset } from '../utils/asset';
import { useTheme } from '../hooks/useTheme';

// `page` is the index of the slider page each link jumps to.
const LINKS = [
  { label: 'About', href: '#about', page: 2 },
  { label: 'Skills', href: '#about', page: 2 },
  { label: 'Projects', href: '#work', page: 4 },
  { label: 'Resume', file: 'Arivoli_S_Resume.pdf' },
  { label: 'Contact', href: '#contact', page: 6, cta: true },
];

const THEMES = [
  { id: 'light', label: 'Off-white & Terracotta', swatch: { background: '#F6F1E8', borderColor: '#C1512F' } },
  { id: 'dark', label: 'Dark', swatch: { background: '#1B1714' } },
  { id: 'ocean', label: 'Ocean', swatch: { background: '#0B2027' } },
  { id: 'midnight', label: 'Midnight', swatch: { background: '#100F1C' } },
  { id: 'terminal', label: 'Terminal', swatch: { background: '#0A0E0A' } },
];

export default function Header({ current, goTo, onRecruiter }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [theme, setTheme] = useTheme();
  const themeBox = useRef(null);

  // close the theme popover when clicking anywhere outside it
  useEffect(() => {
    if (!themeOpen) return undefined;
    const onDown = (e) => { if (!themeBox.current?.contains(e.target)) setThemeOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [themeOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header>
      <nav>
        <div className={`nav-backdrop${drawerOpen ? ' open' : ''}`} id="navBackdrop" onClick={closeDrawer} />

        <div className={`nav-links${drawerOpen ? ' open' : ''}`} id="navLinks">
          <div className="nav-pro-list" id="navProList">
            {LINKS.map((l) => {
              const active = l.page !== undefined && l.page === current;
              const className = [l.cta && 'nav-cta', active && 'active-link'].filter(Boolean).join(' ') || undefined;
              if (l.file) {
                return <a key={l.label} href={asset(l.file)} download onClick={closeDrawer}>{l.label}</a>;
              }
              return (
                <a
                  key={l.label}
                  href={l.href}
                  className={className}
                  onClick={(e) => { e.preventDefault(); goTo(l.page); closeDrawer(); }}
                >
                  {l.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="nav-right">
          <div className="corner-controls">
            <button className="corner-btn" id="recruiterBtn" aria-label="Open recruiter quick view" onClick={onRecruiter}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M9 11H5a2 2 0 00-2 2v7h18v-7a2 2 0 00-2-2h-4M9 11V7a3 3 0 016 0v4M9 11h6" />
              </svg>
              <span>Recruiter View</span>
            </button>

            <div style={{ position: 'relative' }} ref={themeBox}>
              <button className="theme-btn" id="themeToggle" aria-label="Change theme" onClick={() => setThemeOpen((o) => !o)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3a6 6 0 000 12 6 6 0 010 6" />
                </svg>
              </button>
              <div className={`theme-pop${themeOpen ? ' open' : ''}`} id="themePop">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    className={`theme-option${theme === t.id ? ' active' : ''}`}
                    data-theme={t.id}
                    onClick={() => { setTheme(t.id); setThemeOpen(false); }}
                  >
                    <span className="theme-swatch" style={t.swatch} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="logo">
            <svg className="logo-mark" viewBox="0 0 32 32" fill="none">
              <rect x="1" y="1" width="30" height="30" rx="9" fill="var(--ink)" />
              <path d="M11 22L15.2 10.5C15.5 9.7 16.5 9.7 16.8 10.5L21 22" stroke="var(--bg)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12.6 18h6.8" stroke="var(--bg)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="6.4" r="1.9" fill="var(--terracotta)" />
            </svg>
            <span>A<span className="accent">rivoli</span> S</span>
          </div>

          <button className="menu-toggle" id="menuToggle" aria-label="Toggle menu" onClick={() => setDrawerOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
