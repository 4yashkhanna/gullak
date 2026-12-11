import { useState } from 'react';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useUi } from '../../lib/ui.js';
import CharacterVideo from '../../components/CharacterVideo.jsx';


const kinds = [
  { name: 'Savings account', text: 'Safe. Grows slowly.', rate: '4% a year', risk: 1, bg: 'var(--sky-soft)' },
  { name: 'Fixed deposit', text: 'Locked for a while. Grows a bit more.', rate: '7% a year', risk: 1, bg: 'var(--yellow)' },
  { name: 'Mutual fund SIP', text: 'Small amount every month. Goes up and down.', rate: 'about 12% a year*', risk: 3, bg: 'var(--mint)' },
  { name: 'Shares', text: 'Own a tiny piece of a company.', rate: 'can rise or fall a lot', risk: 5, bg: 'var(--pink)' },
];
const words = [
  ['Interest', 'Money the bank pays you for keeping yours.'],
  ['Compounding', 'Growth on top of growth.'],
  ['SIP', 'A fixed amount invested every month.'],
  ['Risk', 'How much the value can go up or down.'],
];
const bars = [
  { label: 'Gullak at home', rate: 0, c: 'var(--peach)' },
  { label: 'Savings 4%', rate: 0.04, c: 'var(--sky)' },
  { label: 'FD 7%', rate: 0.07, c: 'var(--yellow)' },
  { label: 'SIP ~12%', rate: 0.12, c: 'var(--mint)' },
];
// ₹500 at the end of every month, compounded monthly.
const grow = (rate, years) => {
  const n = years * 12;
  if (!rate) return 500 * n;
  const r = rate / 12;
  return 500 * (((1 + r) ** n - 1) / r);
};
const round = (v) => Math.round(v / 100) * 100;

export default function Investing() {
  const [years, setYears] = useState(10);
  const { openDialog } = useUi();
  const values = bars.map((b) => round(grow(b.rate, years)));
  const max = Math.max(...values);

  return (
    <>
      <section className="learn-hero" aria-labelledby="inv-title">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-md-7">
              <h1 id="inv-title" className="h-hero mt-0">What is<br />investing?</h1>
              <p className="lede mt-4">Putting money to work so it can grow over time.</p>
            </div>
            <div className="col-12 col-md-5">
              <div className="inv-bear" aria-hidden="true">
                <CharacterVideo name="bear-idle" width="640" height="640" eager opaque />
                <span className="coin coin--float" style={{ left: '4%', top: '18%', '--s': '44px' }}>₹</span>
                <span className="coin coin--float" style={{ left: '88%', top: '2%', '--s': '58px', animationDelay: '-1s' }}>₹</span>
                <span className="coin coin--float" style={{ left: '92%', top: '62%', '--s': '40px', animationDelay: '-2s' }}>₹</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-4" aria-labelledby="ways-grow">
        <div className="container">
          <h2 id="ways-grow" className="h-section reveal">Four ways money can grow</h2>
          <div className="row g-4">
            {kinds.map((k, i) => (
              <div key={k.name} className="col-12 col-sm-6 col-lg-3 reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <article className="grow-card" style={{ background: k.bg }}>
                  <h3>{k.name}</h3>
                  <p>{k.text}</p>
                  <span className="chip" style={{ background: '#fff' }}>{k.rate}</span>
                  <p className="risk" aria-label={`Risk ${k.risk} out of 5`}>
                    <span aria-hidden="true">Risk</span>
                    {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= k.risk ? 'on' : ''} aria-hidden="true" />)}
                  </p>
                </article>
              </div>
            ))}
          </div>
          <p className="fine-print">*Past average for many Indian equity funds. Not a promise.</p>

          <div className="growth reveal" aria-labelledby="growth-title">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-4">
              <div>
                <h2 id="growth-title" className="growth__title">₹500 a month for {years} years becomes…</h2>
                <p className="growth__sub">You put in ₹{(500 * 12 * years).toLocaleString('en-IN')} in total. The rest is growth.</p>
              </div>
              <ToggleButtonGroup exclusive value={years} onChange={(_, v) => v && setYears(v)} aria-label="How many years" className="pill-toggle pill-toggle--violet">
                {[5, 10, 20].map((y) => <ToggleButton key={y} value={y}>{y} yrs</ToggleButton>)}
              </ToggleButtonGroup>
            </div>
            <ul className="list-unstyled growth__bars" aria-live="polite">
              {bars.map((b, i) => (
                <li key={b.label}>
                  <strong>₹{values[i].toLocaleString('en-IN')}</strong>
                  <span className="growth__bar" style={{ background: b.c, height: `${Math.max(14, (values[i] / max) * 100)}%` }} />
                  <small>{b.label}</small>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="h-section mt-5 pt-4 reveal" id="words-title">Words to know</h2>
          <dl className="row g-4" aria-labelledby="words-title">
            {words.map(([w, d]) => (
              <div key={w} className="col-12 col-sm-6 col-lg-3 reveal">
                <div className="word-card"><dt>{w}</dt><dd>{d}</dd></div>
              </div>
            ))}
          </dl>
          <p className="fine-print mt-4">Under 18? A grown-up invests for you. You can watch it grow in your Grow pot.</p>

          <div className="cta-band cta-band--mint reveal">
            <span className="chip" style={{ background: '#fff' }}>For grown-ups</span>
            <h2>Start a SIP for your child</h2>
            <p>Pick an amount and a goal. We’ll call you back.</p>
            <Button variant="contained" onClick={() => openDialog('investment')}>Ask about starting a SIP</Button>
          </div>
        </div>
      </section>
    </>
  );
}
