import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
import { AppLink } from './AppRouter';
import { useAppRouter } from '../hooks/useAppRouter';

const links = [
  { href: '/', label: 'Beranda', matches: ['/'] },
  { href: '/about.html', label: 'Tentang', matches: ['/about.html'] },
  {
    href: '/facility.html',
    label: 'Mengenal angka',
    matches: ['/facility.html', '/appointment.html'],
  },
  {
    href: '/team.html',
    label: 'Aritmatika',
    matches: ['/team.html', '/testimonial.html'],
  },
  {
    href: '/call-to-action.html',
    label: 'Berhitung',
    matches: [
      '/call-to-action.html',
      '/classes.html',
      '/pertambahan.html',
      '/pengurangan.html',
      '/perkalian.html',
      '/pembagian.html',
      '/selamatop.html',
    ],
  },
  { href: '/contact.html', label: 'Kontak', matches: ['/contact.html'] },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { path } = useAppRouter();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const isLinkActive = (item) => item.matches.includes(path);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="scroll-progress-bar"
        style={{ scaleX }}
      />
      <header className="site-header">
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <div className="container header-inner">
          <AppLink className="brand" href="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-logo-wrap">
              <img
                alt=""
                className="brand-logo"
                src="/img/mari-belajar-123-logo.png"
              />
            </span>
            <span className="brand-copy">
              <strong>Mari Belajar 123</strong>
              <small>Belajar dengan cara kita</small>
            </span>
          </AppLink>

          <nav className="nav-desktop" aria-label="Navigasi utama">
            {links.map((link) => {
              const active = isLinkActive(link);
              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className={`nav-link-item${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <span>{link.label}</span>
                </AppLink>
              );
            })}
          </nav>

          <button
            className="menu-toggle-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX size={18} aria-hidden="true" /> : <FiMenu size={18} aria-hidden="true" />}
            <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-primary-navigation"
              aria-label="Navigasi utama mobile"
              className="mobile-nav-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-nav-list">
                {links.map((link) => {
                  const active = isLinkActive(link);
                  return (
                    <AppLink
                      key={link.href}
                      href={link.href}
                      className={`mobile-nav-link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{link.label}</span>
                      <FiArrowRight size={16} aria-hidden="true" />
                    </AppLink>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export default Navbar;
