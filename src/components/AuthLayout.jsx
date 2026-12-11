import { Link } from 'react-router-dom';
import { Logo } from './Nav.jsx';
import CharacterVideo from './CharacterVideo.jsx';

/** Sign in · Desktop and Open a Gullak · Step 1–3: purple panel with Bhalu on the left, the form on the right. */
export default function AuthLayout({ title, sub, children }) {
  return (
    <div className="auth">
      <div className="container-fluid">
        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-6">
            <aside className="auth__panel" aria-label="Gullak">
              <Link to="/" className="auth__home d-lg-none" aria-label="Gullak home"><Logo light /></Link>
              <p className="auth__panel-title">{title}</p>
              <p className="auth__panel-sub">{sub}</p>
              <div className="auth__bear" aria-hidden="true">
                <CharacterVideo name="bear-idle" width="640" height="640" eager opaque />
              </div>
            </aside>
          </div>
          <div className="col-12 col-lg-6 d-flex">
            <div className="auth__form">
              <Link to="/" className="auth__logo d-none d-lg-inline-flex" aria-label="Gullak home"><Logo /></Link>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
