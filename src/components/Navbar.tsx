'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'profiles', label: 'Profiles', href: '#profiles' },
  { id: 'success-stories', label: 'Stories', href: '#success-stories' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = document.querySelectorAll<HTMLElement>('main section[id]');
      let current = 'home';
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 120) {
          current = sec.id;
        }
      });
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header
      id="header"
      className={`header header-light${scrolled ? ' scrolled' : ''}`}
      role="banner"
    >
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="container nav-container">
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, '#home')}
            className="logo"
            aria-label="Aitemad Marriage Consultancy — Home"
          >
            <BrandLogo theme="light" />
          </a>

          {menuOpen && (
            <div
              className="nav-backdrop"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
            />
          )}

          <ul className={`nav-menu${menuOpen ? ' open' : ''}`} id="navMenu">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className={`nav-link${activeId === item.id ? ' active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/register"
                className="nav-dashboard"
                onClick={() => setMenuOpen(false)}
              >
                <span>Register Bio</span>
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="nav-cta"
                onClick={() => setMenuOpen(false)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <LayoutDashboard size={14} aria-hidden="true" />
                <span>Manager</span>
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className={`hamburger${menuOpen ? ' open' : ''}`}
            id="hamburger"
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            aria-controls="navMenu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>
    </header>
  );
}
