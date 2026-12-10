import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Route, Routes, useSearchParams } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import ContactDialog from './components/forms/ContactDialog.jsx';
import { UiContext } from './lib/ui.js';
import Home from './pages/Home.jsx';

const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [tab, setTab] = useState('open');
  const [toast, setToast] = useState(null);
  const returnFocus = useRef(null);
  const [params, setParams] = useSearchParams();

  const openContact = useCallback(() => {
    returnFocus.current = document.activeElement;
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  // Jump to the "Get started" card with a given tab open (nav Sign in, Open my Gullak, footer links…)
  const openTab = useCallback((name) => {
    setTab(name);
    const el = document.getElementById('get-started');
    el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById(`tab-${name}`)?.focus({ preventScroll: true }), 450);
  }, []);

  const notify = useCallback((message, severity = 'success') => setToast({ message, severity, key: Date.now() }), []);

  // Deep links: /?contact=1, /?enquiry=investment|loan, /?tab=signin
  useEffect(() => {
    const enquiry = params.get('enquiry') || params.get('tab');
    if (params.get('contact')) setContactOpen(true);
    else if (['investment', 'loan', 'signin', 'open'].includes(enquiry)) setTimeout(() => openTab(enquiry), 100);
    else return;
    setParams({}, { replace: true });
  }, [params, setParams, openTab]);

  const ui = useMemo(() => ({ openContact, openTab, notify, tab, setTab }), [openContact, openTab, notify, tab]);

  return (
    <UiContext.Provider value={ui}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ContactDialog
        open={contactOpen}
        onClose={closeContact}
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
