import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import ContactDialog from './components/forms/ContactDialog.jsx';
import EnquiryDialog from './components/forms/EnquiryDialog.jsx';
import { UiContext } from './lib/ui.js';
import Home from './pages/Home.jsx';

// Every inner page is its own chunk (hand-off §10).
const SignIn = lazy(() => import('./pages/SignIn.jsx'));
const Join = lazy(() => import('./pages/Join.jsx'));
const MyGullak = lazy(() => import('./pages/MyGullak.jsx'));
const LearnLayout = lazy(() => import('./pages/learn/LearnLayout.jsx'));
const Payments = lazy(() => import('./pages/learn/Payments.jsx'));
const Saving = lazy(() => import('./pages/learn/Saving.jsx'));
const Investing = lazy(() => import('./pages/learn/Investing.jsx'));
const AroundTheWorld = lazy(() => import('./pages/learn/AroundTheWorld.jsx'));
const Safety = lazy(() => import('./pages/learn/Safety.jsx'));
const Parents = lazy(() => import('./pages/Parents.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const USER_KEY = 'gullak:user';
const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
};

/** /my-gullak needs a signed-in explorer; otherwise go to /sign-in and come back after. */
function RequireUser({ user, children }) {
  const { pathname } = useLocation();
  return user ? children : <Navigate to="/sign-in" replace state={{ from: pathname }} />;
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [dialog, setDialog] = useState(null); // 'investment' | 'loan' | null
  const [dialogNote, setDialogNote] = useState('');
  const [tab, setTab] = useState('open');
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(readUser);
  const returnFocus = useRef(null);
  const [params, setParams] = useSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const openContact = useCallback(() => {
    returnFocus.current = document.activeElement;
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  // Investment / loan enquiry as a popup, from any page (hand-off §4.1).
  const openDialog = useCallback((kind, note = '') => {
    returnFocus.current = document.activeElement;
    setDialogNote(note);
    setDialog(kind);
  }, []);

  // Homepage "Get started" card with a given tab open.
  const openTab = useCallback((name) => {
    const go = () => {
      setTab(name);
      const el = document.getElementById('get-started');
      el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => document.getElementById(`tab-${name}`)?.focus({ preventScroll: true }), 450);
    };
    if (window.location.pathname.replace(import.meta.env.BASE_URL, '/') !== '/') {
      navigate('/');
      setTimeout(go, 200);
    } else go();
  }, [navigate]);

  const notify = useCallback((message, severity = 'success') => setToast({ message, severity, key: Date.now() }), []);

  const signIn = useCallback((u) => {
    localStorage.setItem(USER_KEY, JSON.stringify(u));
    setUser(u);
  }, []);
  const signOut = useCallback(() => {
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  // Deep links: ?contact=1, ?enquiry=investment|loan (opens the popup), /?tab=signin|open
  useEffect(() => {
    const enquiry = params.get('enquiry');
    const t = params.get('tab');
    if (params.get('contact')) setContactOpen(true);
    else if (enquiry === 'investment' || enquiry === 'loan') setDialog(enquiry);
    else if (['investment', 'loan', 'signin', 'open'].includes(t)) setTimeout(() => openTab(t), 100);
    else return;
    setParams({}, { replace: true });
  }, [params, setParams, openTab]);

  // New route → start at the top (hash links inside a page still scroll to their section).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  const ui = useMemo(
    () => ({ openContact, openDialog, openTab, notify, tab, setTab, user, signIn, signOut }),
    [openContact, openDialog, openTab, notify, tab, user, signIn, signOut],
  );

  // Sign in and Open a Gullak are full-screen pages in Figma (no nav, no footer).
  const bare = pathname === '/sign-in' || pathname === '/join';

  return (
    <UiContext.Provider value={ui}>
      <a className="skip-link" href="#main">Skip to content</a>
      {!bare && <Nav />}
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/join" element={<Join />} />
            <Route path="/my-gullak" element={<RequireUser user={user}><MyGullak /></RequireUser>} />
            <Route path="/learn" element={<LearnLayout />}>
              <Route index element={<Navigate to="payments" replace />} />
              <Route path="payments" element={<Payments />} />
              <Route path="saving" element={<Saving />} />
              <Route path="investing" element={<Investing />} />
              <Route path="world" element={<AroundTheWorld />} />
              <Route path="safety" element={<Safety />} />
            </Route>
            <Route path="/parents" element={<Parents />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!bare && <Footer />}
      <ContactDialog open={contactOpen} onClose={closeContact} onExited={() => returnFocus.current?.focus?.()} />
      <EnquiryDialog
        kind={dialog}
        note={dialogNote}
        onClose={() => setDialog(null)}
        onExited={() => returnFocus.current?.focus?.()}
      />
      <Snackbar
        key={toast?.key}
        open={Boolean(toast)}
        autoHideDuration={4000}
        onClose={(_, reason) => reason !== 'clickaway' && setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          variant="filled"
          severity={toast?.severity || 'success'}
          onClose={() => setToast(null)}
          sx={toast?.severity === 'error' ? { background: '#FFE3E3', color: 'text.primary' } : undefined}
        >
          {toast?.message}
        </Alert>
      </Snackbar>
    </UiContext.Provider>
  );
}
