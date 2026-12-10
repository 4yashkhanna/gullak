import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { useUi } from '../lib/ui.js';

export const Logo = ({ light = false }) => (
  <span className={`logo ${light ? 'logo--light' : ''}`}>
    {!light && <span className="coin" aria-hidden="true">₹</span>}
    <span className="logo__word">gullak</span>
  </span>
);

const links = [
  { label: 'My Gullak', hash: 'ways' },
  { label: 'Learn', hash: 'learn' },
  { label: 'For parents', hash: 'parents' },
];

export default function Nav() {
  const { openContact, openTab } = useUi();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // On the 404 page, go home first, then do the in-page action.
  const go = (fn) => () => {
    setMenu(false);
    if (pathname !== '/') {
      navigate('/');
      setTimeout(fn, 120);
    } else fn();
  };
  const scrollTo = (id) => go(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }));

  const items = (
    <>
      {links.map((l) => (
        <a key={l.hash} href={`/#${l.hash}`} onClick={(e) => { e.preventDefault(); scrollTo(l.hash)(); }} className="nav__link">
          {l.label}
        </a>
      ))}
      <button type="button" className="nav__link" onClick={() => { setMenu(false); openContact(); }}>
        Contact us
      </button>
    </>
  );

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav__logo" aria-label="Gullak home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
        </Link>
        <div className="nav__links d-none d-xl-flex">{items}</div>
        <div className="nav__actions d-none d-xl-flex">
          <Button variant="outlined" onClick={go(() => openTab('signin'))} sx={{ boxShadow: 'none' }}>Sign in</Button>
          <Button variant="contained" onClick={go(() => openTab('open'))}>Open my Gullak</Button>
        </div>
        <IconButton
          className="nav__menu d-xl-none"
          aria-label="Open menu"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu(true)}
        >
          <span className="burger" aria-hidden="true"><i /><i /><i /></span>
        </IconButton>
      </nav>
      <Drawer anchor="top" open={menu} onClose={() => setMenu(false)} slotProps={{ paper: { className: 'mobile-menu', id: 'mobile-menu' } }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Logo />
          <IconButton className="dialog-close position-static" aria-label="Close menu" onClick={() => setMenu(false)}>×</IconButton>
        </div>
        <div className="mobile-menu__links">{items}</div>
        <div className="d-grid gap-3 mt-4">
          <Button variant="outlined" onClick={go(() => openTab('signin'))}>Sign in</Button>
          <Button variant="contained" onClick={go(() => openTab('open'))}>Open my Gullak</Button>
        </div>
      </Drawer>
    </header>
  );
}
