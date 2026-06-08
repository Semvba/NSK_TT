'use client';

import { useState, useEffect } from 'react';

const LINKS = [
  ['deelnemers', 'Deelnemers'],
  ['programma', 'Programma'],
  ['parcours', 'Parcours'],
  ['sponsors', 'Sponsoren'],
  ['over-ons', 'Over ons'],
  ['contact', 'Contact'],
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      <nav className={`nav on-photo${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            <span className="flag-mark">
              <span className="r"></span>
              <span className="w"></span>
              <span className="b"></span>
            </span>
            <span className="brand-name">
              NSK<span className="dot">.</span>TIJDRIJDEN
            </span>
          </a>
          <div className="nav-links">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
            <a href="#deelnemers" className="btn btn-primary">
              Inschrijven
            </a>
          </div>
          <button
            className={`burger${open ? ' open' : ''}`}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#deelnemers" className="btn btn-primary" onClick={() => setOpen(false)}>
          Schrijf je in →
        </a>
      </div>
    </>
  );
}
