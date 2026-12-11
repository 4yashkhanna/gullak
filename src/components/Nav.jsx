import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { useUi } from '../lib/ui.js';

const B = import.meta.env.BASE_URL;

export const Logo = ({ light = false }) => (
  <span className={`logo ${light ? 'logo--light' : ''}`}>
    {!light && <span className="coin" aria-hidden="true">₹</span>}
    <span className="logo__word">gullak</span>
  </span>
);

const links = [
  { label: 'My Gullak', to: '/my-gullak' },
  { label: 'Learn', to: '/learn/payments', match: '/learn' },
  { label: 'For parents', to: '/parents' },
];

export default function Nav() {
  const { openContact, user } = useUi();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const close = () => setMenu(false);
  const items = (
    <>
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          onClick={close}
          className={({ isActive }) => `nav__link ${isActive || (l.match && window.location.pathname.includes(l.match)) ? 'is-active' : ''}`}
        >
          {l.label}
        </NavLink>
      ))}
      <button type="button" className="nav__link" onClick={() => { close(); openContact(); }}>
        Contact us
      </button>
    </>
  );

  // Signed in: an avatar pill with the explorer's name replaces both buttons (Figma: My Gullak · Dashboard).
  const actions = user ? (
    <Link to="/my-gullak" className="avatar-pill" onClick={close}>
      <img src={B + 'media/fox-wink.webp'} alt="" width="40" height="40" />
      {user.name}
    </Link>
  ) : (
    <>
      <Button variant="outlined" component={Link} to="/sign-in" onClick={close} sx={{ boxShadow: 'none' }}>Sign in</Button>
      <Button variant="contained" component={Link} to="/join" onClick={close}>Open my Gullak</Button>
    </>
  );

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav" aria-label="Main">
        <Link to="/" className="nav__logo" aria-label="Gullak home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
        </Link>
        <div className="nav__links d-none d-xl-flex">{items}</div>
        <div className="nav__actions d-none d-xl-flex">{actions}</div>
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
      <Drawer anchor="top" open={menu} onClose={close} slotProps={{ paper: { className: 'mobile-menu', id: 'mobile-menu' } }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Logo />
          <IconButton className="dialog-close position-static" aria-label="Close menu" onClick={close}>×</IconButton>
        </div>
        <div className="mobile-menu__links">{items}</div>
        <div className="d-grid gap-3 mt-4">{actions}</div>
      </Drawer>
    </header>
  );
}
