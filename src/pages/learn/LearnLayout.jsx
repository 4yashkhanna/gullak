import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useReveal } from '../../lib/ui.js';

const tabs = [
  ['payments', 'Payments'],
  ['saving', 'Saving'],
  ['investing', 'Investing'],
  ['world', 'Around the world'],
  ['safety', 'Stay safe'],
];

/** Shared Learn layout: the pill tab bar from the Learn frames, then the page. */
export default function LearnLayout() {
  const { pathname } = useLocation();
  useReveal([pathname]);
  useEffect(() => {
    const t = tabs.find(([p]) => pathname.endsWith(p));
    if (t) document.title = `Learn · ${t[1]} · Gullak`;
  }, [pathname]);
  return (
    <div className={`learn-page learn-page--${pathname.split('/').pop()}`}>
      <div className="container">
        <nav className="learn-tabs" aria-label="Learn">
          {tabs.map(([p, l]) => (
            <NavLink key={p} to={`/learn/${p}`} className={({ isActive }) => (isActive ? 'is-active' : '')}>{l}</NavLink>
          ))}
        </nav>
      </div>
      <Outlet />
    </div>
  );
}
