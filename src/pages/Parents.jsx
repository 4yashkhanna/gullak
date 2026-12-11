import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import CharacterVideo from '../components/CharacterVideo.jsx';
import { useReveal, useUi } from '../lib/ui.js';

const B = import.meta.env.BASE_URL;

const steps = [
  { n: 1, title: 'Add money', text: 'UPI or auto pocket money', chip: '+₹500 every Monday', c: 'var(--mint)' },
  { n: 2, title: 'They decide', text: 'Spend, save or grow', chip: 'Their choice', c: 'var(--yellow)' },
  { n: 3, title: 'You stay in the loop', text: 'Alerts and a weekly summary', chip: 'Every Sunday', c: 'var(--violet-soft)' },
];
const faqs = [
  ['Is this a real bank account?', 'It links to a savings account in your child’s name. You stay the guardian.'],
  ['How old does my child need to be?', 'Class 6 and up, about 10 to 17. Under 10, a grown-up opens and runs the account.'],
  ['Can they spend without me knowing?', 'No. Every payment pings you, and big buys can wait for your OK.'],
  ['Can I see what they’re learning?', 'Yes. The weekly summary shows the badges they earned and the Learn places they visited.'],
];
const trust = [
  ['Accounts for kids 10+ under RBI rules', 'var(--mint)'],
  ['Payments via UPI Circle', 'var(--sky)'],
  ['No ads, no selling data', 'var(--pink)'],
  ['Turn it all off any time', 'var(--yellow)'],
];

export default function Parents() {
  const { openContact, openDialog, notify } = useUi();
  const navigate = useNavigate();
  const [limit, setLimit] = useState(2000);
  const [toggles, setToggles] = useState({ ask: true, games: false, alerts: true });
  const [open, setOpen] = useState(0);
  useReveal([]);
  useEffect(() => {
    document.title = 'For parents · Gullak';
  }, []);

  const flip = (k, label) => (e) => {
    setToggles((t) => ({ ...t, [k]: e.target.checked }));
    notify(`${label} ${e.target.checked ? 'on' : 'off'}.`, 'info');
  };
  const rows = [
    ['ask', 'Ask me before big buys', 'Anything over ₹500'],
    ['games', 'Online games & shopping', toggles.games ? 'Allowed' : 'Blocked for now'],
    ['alerts', 'Instant alerts', 'A ping for every payment'],
  ];

  return (
    <div className="parents">
      <section className="p-hero" aria-labelledby="p-title">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <span className="chip" style={{ background: 'var(--violet-soft)' }}>For parents</span>
              <h1 id="p-title" className="h-display">Their money.<br />Your peace of mind.</h1>
              <p className="lede">You top up and set the limits.<br />They learn to run the rest.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Button variant="contained" onClick={() => navigate('/join')}>Open a Gullak for my child</Button>
                <Button variant="outlined" onClick={openContact}>Contact us</Button>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="p-hero__bear" aria-hidden="true">
                <CharacterVideo name="bear-idle" width="640" height="640" eager opaque />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how p-topups" aria-labelledby="topups-title">
        <img src={B + 'media/wave-sky.svg'} alt="" className="wave-top" width="1440" height="80" aria-hidden="true" />
        <div className="container">
          <h2 id="topups-title" className="h-section text-center reveal">How top-ups work</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.n} className="step reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="step__num" style={{ background: s.c }}>{s.n}</span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
                <span className="chip" style={{ background: s.c }}>{s.chip}</span>
                {i < 2 && <img src={B + 'media/arrow.svg'} alt="" width="56" height="24" className="step__arrow" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="limits-title">
        <div className="container">
          <h2 id="limits-title" className="h-section mb-2 reveal">Limits you set</h2>
          <p className="lede mb-5 reveal">Change them any time. Your child sees them too.</p>
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-7">
              <div className="limits reveal">
                <div className="limits__row">
                  <div><strong id="lim-label">Monthly spend limit</strong><small>Through UPI Circle</small></div>
                  <div className="stepper-pill" role="group" aria-labelledby="lim-label">
                    <IconButton size="small" aria-label="Lower the limit by ₹500" onClick={() => setLimit((l) => Math.max(500, l - 500))} disabled={limit <= 500}>−</IconButton>
                    <output aria-live="polite">₹{limit.toLocaleString('en-IN')}</output>
                    <IconButton size="small" aria-label="Raise the limit by ₹500" onClick={() => setLimit((l) => Math.min(10000, l + 500))} disabled={limit >= 10000}>+</IconButton>
                  </div>
                </div>
                {rows.map(([k, t, sub]) => (
                  <div className="limits__row" key={k}>
                    <div><strong id={`sw-${k}`}>{t}</strong><small>{sub}</small></div>
                    <Switch checked={toggles[k]} onChange={flip(k, t)} slotProps={{ input: { 'aria-labelledby': `sw-${k}` } }} className="gk-switch" />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-5 text-center">
              <CharacterVideo name="fox-camera-loop" width="466" height="602" className="p-fox" />
            </div>
          </div>

          <div className="row g-4 mt-5">
            <div className="col-12 col-md-6 reveal"><div className="see-card" style={{ background: 'var(--violet-soft)' }}><h3>You can see</h3><p>Balance, every payment, every pot, weekly summary</p></div></div>
            <div className="col-12 col-md-6 reveal"><div className="see-card" style={{ background: 'var(--yellow)' }}><h3>They decide</h3><p>What to buy, how to split, which pot to fill</p></div></div>
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="faq-title">
        <div className="container">
          <h2 id="faq-title" className="h-section reveal">Questions parents ask</h2>
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-8">
              {faqs.map(([q, a], i) => (
                <Accordion key={q} expanded={open === i} onChange={(_, x) => setOpen(x ? i : -1)} disableGutters className="faq">
                  <AccordionSummary expandIcon={<span className="faq__icon" aria-hidden="true">{open === i ? '−' : '+'}</span>} id={`faq-${i}`} aria-controls={`faq-${i}-a`}>
                    {q}
                  </AccordionSummary>
                  <AccordionDetails id={`faq-${i}-a`}>{a}</AccordionDetails>
                </Accordion>
              ))}
            </div>
            <div className="col-12 col-lg-4 text-center d-none d-lg-block">
              <CharacterVideo name="bear-piggy" width="480" height="728" className="p-bear" />
            </div>
          </div>
          <ul className="list-unstyled d-flex flex-wrap justify-content-center gap-3 mt-5">
            {trust.map(([t, c]) => <li key={t} className="chip" style={{ background: c }}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="plan-title">
        <div className="container">
          <h2 id="plan-title" className="h-section reveal">Plan ahead</h2>
          <div className="row g-4">
            <div className="col-12 col-md-6 reveal">
              <div className="plan-card" style={{ background: 'var(--mint)' }}>
                <span className="chip" style={{ background: '#fff' }}>Investing</span>
                <h3>Start a SIP for your child</h3>
                <p>A small amount every month, for school or college.</p>
                <Button variant="contained" onClick={() => openDialog('investment')}>Ask about a SIP</Button>
              </div>
            </div>
            <div className="col-12 col-md-6 reveal">
              <div className="plan-card" style={{ background: 'var(--sky-soft)' }}>
                <span className="chip" style={{ background: '#fff' }}>Loans</span>
                <h3>Education loan</h3>
                <p>For school fees or college. Tell us what you need.</p>
                <Button variant="contained" onClick={() => openDialog('loan')}>Ask about a loan</Button>
              </div>
            </div>
          </div>

          <div className="ready reveal">
            <h2>Ready when you are.</h2>
            <p>Takes 5 minutes. Keep your PAN and your child’s Aadhaar handy.</p>
            <div className="d-flex flex-wrap gap-3">
              <Button variant="outlined" onClick={() => navigate('/join')}>Open a Gullak</Button>
              <Button variant="soft" className="btn-white" onClick={openContact}>Contact us</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
