import { useUi } from '../lib/ui.js';

// Public files live under the site's base path (/ locally, /gullak/ on GitHub Pages).
const B = import.meta.env.BASE_URL;

const scroll = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const { openContact, openTab } = useUi();
  const act = (fn) => (e) => {
    e.preventDefault();
    fn();
  };
  return (
    <footer className="footer">
      <img src={B + 'media/wave-footer.svg'} alt="" className="footer__wave" width="1440" height="70" aria-hidden="true" />
      <div className="container">
        <div className="row g-5">
          <div className="col-12 col-lg-5">
            <p className="footer__logo">gullak</p>
            <p className="footer__tag">Money, made sense of.<br />A B.Des student project. Not a real bank.</p>
          </div>
          <nav className="col-6 col-md-4 col-lg-2 footer__col" aria-label="Explore">
            <h2>Explore</h2>
            <a href="/#learn" onClick={scroll('learn')}>Money Town</a>
            <a href="/#how" onClick={scroll('how')}>How it works</a>
            <a href="/#ways" onClick={scroll('ways')}>Gullak</a>
            <a href="/#badges" onClick={scroll('badges')}>Badges</a>
          </nav>
          <nav className="col-6 col-md-4 col-lg-2 footer__col" aria-label="Grown-ups">
            <h2>Grown-ups</h2>
            <a href="/#parents" onClick={scroll('parents')}>For parents</a>
            <a href="/?contact=1" onClick={act(openContact)}>For teachers</a>
            <a href="/?contact=1" onClick={act(openContact)}>Contact us</a>
            <a href="/?enquiry=investment" onClick={act(() => openTab('investment'))}>Start a SIP</a>
            <a href="/?enquiry=loan" onClick={act(() => openTab('loan'))}>Education loan</a>
          </nav>
          <div className="col-12 col-md-4 col-lg-3 footer__col">
            <h2>Made by</h2>
            <span>Tanvee Goenka</span>
            <span>Hitanshi Jain</span>
            <span>Varshita Pinnamaneni</span>
            <span>Yash Khanna</span>
          </div>
        </div>
        <p className="footer__copy">© 2026 Gullak</p>
      </div>
    </footer>
  );
}
