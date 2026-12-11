import { useState } from 'react';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/about.html', label: 'Tentang' },
  { href: '/facility.html', label: 'Mengenal angka' },
  { href: '/team.html', label: 'Aritmatika' },
  { href: '/call-to-action.html', label: 'Berhitung' },
  { href: '/contact.html', label: 'Kontak' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <a className="brand" href="/" onClick={() => setMenuOpen(false)}>
        <img alt="" className="brand-logo" src="/img/mari-belajar-123-logo.png" />
        <span className="brand-copy">
          <strong>Mari Belajar 123</strong>
          <small>Belajar dengan cara kita</small>
        </span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Tutup' : 'Menu'}
      </button>
      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Navigasi utama"
      >
        {links.map((link) => (
          <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
