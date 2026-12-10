import { useEffect, useMemo, useState } from 'react';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Slider from '@mui/material/Slider';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useReveal, useUi } from '../lib/ui.js';
import { getRates } from '../lib/api.js';
import { onlyDigits } from '../lib/validation.js';
import { InvestmentForm, LoanForm, OpenGullakForm, SignInForm } from '../components/forms/GetStartedForms.jsx';

// Public files live under the site's base path (/ locally, /gullak/ on GitHub Pages).
const B = import.meta.env.BASE_URL;

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/* ───────────── 01 Hero ───────────── */
function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-12 col-md-7 col-lg-6 hero__copy">
            <span className="chip" style={{ background: 'var(--yellow)' }}>For explorers in Class 6 and up</span>
            <h1 id="hero-title" className="h-hero">
              Follow your <span className="text-orange">money</span> around town.
            </h1>
            <div className="hero__ctas">
              <Button variant="contained" onClick={() => scrollTo('learn')}>Start exploring</Button>
              <Button variant="outlined" onClick={() => scrollTo('ways')}>Meet Lomu &amp; Bhalu</Button>
            </div>
          </div>
          <div className="col-12 col-md-5 col-lg-6">
            <div className="hero__art" aria-hidden="true">
              <img className="hero__sun" src={B + 'media/blob-sun.svg'} alt="" width="266" height="246" />
              <img className="hero__fox" src={B + 'media/fox-hero.webp'} alt="" width="640" height="527" fetchPriority="high" />
              <div className="bubble">
                Psst! UPI is a paper plane<br />that only flies with your PIN.
                <img src={B + 'media/bubble-tail.svg'} alt="" width="34" height="28" className="bubble__tail" />
              </div>
              <span className="sticker" style={{ left: '77.4%', top: '23.4%', background: 'var(--violet-soft)', '--r': '8deg' }}>INVEST</span>
              <span className="sticker" style={{ left: '83.6%', top: '80%', background: 'var(--sky)', '--r': '-6deg' }}>SAVE</span>
              <span className="sticker" style={{ left: '12.2%', top: '22.5%', background: 'var(--mint)', '--r': '-18deg' }}>LEARN</span>
              <span className="sticker" style={{ left: '24%', top: '77%', background: 'var(--pink)', '--r': '12.5deg' }}>PAYMENTS</span>
              <span className="coin coin--float" style={{ left: '81.6%', top: '48.4%', '--s': '54px' }}>₹</span>
              <span className="coin coin--float" style={{ left: '17.4%', top: '37.6%', '--s': '47px', animationDelay: '-1.2s' }}>₹</span>
              <span className="coin coin--float" style={{ left: '91.5%', top: '76.7%', '--s': '34px', animationDelay: '-2s' }}>₹</span>
              <span className="coin coin--float" style={{ left: '25.2%', top: '63.4%', '--s': '34px', animationDelay: '-.6s' }}>₹</span>
              <img className="sparkle" src={B + 'media/sparkle-pink.svg'} alt="" width="28" height="28" style={{ left: '4.1%', top: '9.4%' }} />
              <img className="sparkle" src={B + 'media/sparkle-violet.svg'} alt="" width="22" height="22" style={{ left: '97%', top: '37.5%' }} />
              <img className="sparkle" src={B + 'media/sparkle-sky.svg'} alt="" width="20" height="20" style={{ left: '0%', top: '96%' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 02 Spend · Save · Grow ───────────── */
const tiles = [
  { name: 'Spend', text: ['Pay with UPI.', 'Grown-ups set the limit.'], bg: '#F4F1FF', img: B + 'media/fox-pay.webp', w: 220, h: 254, go: 'how' },
  { name: 'Save', text: ['Fill pots for', 'things you want.'], bg: 'var(--yellow)', img: B + 'media/bear-gullak.webp', w: 243, h: 344, go: 'savings' },
  { name: 'Grow', text: ['See how investing', 'grows money.'], bg: 'var(--mint)', img: B + 'media/bear-stand.svg', w: 232, h: 279, go: 'get-started', tab: 'investment' },
];
function Ways() {
  const { openTab } = useUi();
  return (
    <section id="ways" className="section ways" aria-labelledby="ways-title">
      <div className="container">
        <h2 id="ways-title" className="h-section reveal">One bank account. Three ways to use it!</h2>
        <div className="row g-4">
          {tiles.map((t, i) => (
            <div key={t.name} className={`col-12 ${i === 2 ? 'col-md-12' : 'col-md-6'} col-lg-4 reveal`} style={{ transitionDelay: `${i * 60}ms` }}>
              <a
                href={`#${t.go}`}
                className={`tile tile--${t.name.toLowerCase()}`}
                style={{ background: t.bg }}
                onClick={(e) => { e.preventDefault(); if (t.tab) openTab(t.tab); else scrollTo(t.go); }}
              >
                <div className="tile__text">
                  <h3 className="tile__title">{t.name}</h3>
                  <p className="tile__body">{t.text[0]}<br />{t.text[1]}</p>
                </div>
                <span className="go" aria-hidden="true">→</span>
                <div className="tile__art">
                  <span className="ground" />
                  <img src={t.img} alt="" width={t.w} height={t.h} loading="lazy" />
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── 03 How it works ───────────── */
const steps = [
  { n: 1, title: 'Family adds money', chip: '+₹500', c: 'var(--mint)' },
  { n: 2, title: 'You split it', chip: 'Spend · Save · Grow', c: 'var(--yellow)' },
  { n: 3, title: 'Limits keep you safe', chip: '₹2,000 a month', c: 'var(--violet-soft)' },
];
function How() {
  return (
    <section id="how" className="how" aria-labelledby="how-title">
      <img src={B + 'media/wave-sky.svg'} alt="" className="wave-top" width="1440" height="80" aria-hidden="true" />
      <div className="container">
        <h2 id="how-title" className="h-section text-center reveal">How it works</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.n} className="step reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="step__num" style={{ background: s.c }}>{s.n}</span>
              <h3 className="step__title">{s.title}</h3>
              <span className="chip" style={{ background: s.c }}>{s.chip}</span>
              {i < 2 && <img src={B + 'media/arrow.svg'} alt="" width="56" height="24" className="step__arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── 03b Get started (all brief forms) ───────────── */
const formTabs = [
  { id: 'open', label: 'Open a Gullak', short: 'Open a Gullak', C: OpenGullakForm },
  { id: 'investment', label: 'Investment enquiry', short: 'Investment', C: InvestmentForm },
  { id: 'loan', label: 'Loan enquiry', short: 'Loan', C: LoanForm },
  { id: 'signin', label: 'Sign in', short: 'Sign in', C: SignInForm },
];
function GetStarted() {
  const { tab, setTab } = useUi();
  const mobile = useMediaQuery('(max-width:767.98px)');
  return (
    <section id="get-started" className="section get-started" aria-labelledby="gs-title">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-12 col-lg-4 reveal">
            <span className="chip" style={{ background: 'var(--yellow)' }}>Get started</span>
            <h2 id="gs-title" className="h-section mt-3 mb-3">Open, ask<br />or sign in.</h2>
            <p className="lede">Everything starts here.</p>
            <ul className="trust">
              {['A grown-up is always the guardian', 'Payments through UPI Circle', 'No ads. Your data stays yours.'].map((t) => (
                <li key={t}><span className="tick"><img src={B + 'media/tick.svg'} alt="" width="16" height="16" /></span>{t}</li>
              ))}
            </ul>
            <div className="gs-bear d-none d-lg-block">
              <span className="ground" />
              <img src={B + 'media/bear-gullak.webp'} alt="" width="240" height="340" loading="lazy" />
            </div>
          </div>
          <div className="col-12 col-lg-8 reveal">
            <div className="form-card">
              {mobile ? (
                <ToggleButtonGroup
                  exclusive
                  value={tab}
                  onChange={(_, v) => v && setTab(v)}
                  aria-label="Choose a form"
                  className="tab-grid"
                >
                  {formTabs.map((t) => (
                    <ToggleButton key={t.id} value={t.id} id={`tab-${t.id}`} aria-controls={`panel-${t.id}`}>{t.short}</ToggleButton>
                  ))}
                </ToggleButtonGroup>
              ) : (
                <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="Choose a form" variant="scrollable" scrollButtons={false} className="form-tabs">
                  {formTabs.map((t) => (
                    <Tab key={t.id} value={t.id} label={t.label} id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} />
                  ))}
                </Tabs>
              )}
              {formTabs.map(({ id, C }) => (
                <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} hidden={tab !== id}>
                  {/* kept mounted so switching tabs keeps typed values */}
                  <C />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 04 Learn · Money Town ───────────── */
const pins = [
  { label: 'Saving', c: '#7B5CFF', x: 20.4, y: 14.9, go: 'savings' },
  { label: 'Payments', c: '#FF7A2F', x: 48.3, y: 14.9, go: 'how' },
  { label: 'Stay safe', c: '#FF8FB1', x: 62.5, y: 25.6, go: 'rules' },
  { label: 'Investing', c: '#4CC38A', x: 59.7, y: 43.4, tab: 'investment' },
  { label: 'Around the world', c: '#3FA9FF', x: 33.3, y: 57.7, go: 'world' },
];
function Learn() {
  const { openTab } = useUi();
  return (
    <section id="learn" className="learn" aria-labelledby="learn-title">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5 reveal">
          <h2 id="learn-title" className="h-section mb-0">Learn money,<br />one place at a time.</h2>
          <Button variant="contained" onClick={() => scrollTo('savings')}>Open Learn</Button>
        </div>
        <div className="map-wrap reveal">
          <div className="map-scroll" tabIndex={0} aria-label="Money Town map. Scroll sideways to see all of it.">
            <div className="map-card">
              <img src={B + 'media/money-town.svg'} alt="Illustrated map of Money Town with a bank, post office, school, market, ATM and a coin-tree garden" width="1248" height="702" loading="lazy" />
              {pins.map((p) => (
                <a
                  key={p.label}
                  href={`#${p.go || 'get-started'}`}
                  className="pin"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  onClick={(e) => { e.preventDefault(); if (p.tab) openTab(p.tab); else scrollTo(p.go); }}
                >
                  <i style={{ background: p.c }} />{p.label}
                </a>
              ))}
            </div>
          </div>
          <img className="map-fox" src={B + 'media/fox-wave.webp'} alt="" width="280" height="314" loading="lazy" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

/* ───────────── 06 ₹100 around the world (live API) ───────────── */
const cards = [
  { code: 'JPY', country: 'JAPAN', sym: '¥', unit: 'yens', c: 'var(--pink)', thing: 'a bowl of ramen', r: '3deg', dp: 0 },
  { code: 'USD', country: 'USA', sym: '$', unit: 'dollars', c: 'var(--sky)', thing: 'a pack of gum', r: '-2deg', dp: 2 },
  { code: 'GBP', country: 'UK', sym: '£', unit: 'pounds', c: 'var(--orange)', thing: 'a red-bus sticker', r: '2deg', dp: 2 },
  { code: 'EUR', country: 'EUROPE', sym: '€', unit: 'euros', c: 'var(--violet)', thing: 'a scoop of gelato', r: '-3deg', dp: 2 },
];
function World() {
  const [amount, setAmount] = useState('100');
  const [debounced, setDebounced] = useState(100);
  const [rates, setRates] = useState(null);
  useEffect(() => {
    getRates().then(setRates);
  }, []);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(Math.min(100000, Math.max(1, Number(amount) || 0))), 250);
    return () => clearTimeout(id);
  }, [amount]);
  const n = Number(amount);
  const err = amount && (n < 1 || n > 100000) ? 'Try between ₹1 and ₹1,00,000.' : '';
  return (
    <section id="world" className="section world" aria-labelledby="world-title">
      <div className="container">
        <div className="row g-4 align-items-end mb-5">
          <div className="col-12 col-lg-8 reveal">
            <h2 id="world-title" className="h-section mb-4">What’s your ₹{Number(debounced).toLocaleString('en-IN')} worth<br className="d-none d-md-inline" /> around the world?</h2>
            <span className="live-badge">
              <i className={rates && !rates.live ? 'is-off' : ''} />
              {rates && !rates.live ? 'Rates from yesterday · offline' : 'Live rates · Frankfurter API'}
            </span>
          </div>
          <div className="col-12 col-md-6 col-lg-4 reveal">
            <TextField
              id="world-amount"
              label="Type an amount"
              value={amount}
              onChange={(e) => setAmount(onlyDigits(e.target.value, 6))}
              error={Boolean(err)}
              helperText={err || undefined}
              slotProps={{ input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> }, htmlInput: { inputMode: 'numeric' } }}
            />
          </div>
        </div>
        <div className="row g-4" aria-live="polite">
          {cards.map((c, i) => {
            const v = rates ? debounced * rates.rates[c.code] : null;
            return (
              <div key={c.code} className="col-12 col-sm-6 col-lg-3 reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <article className="postcard" style={{ '--r': c.r }}>
                  <span className="postmark" style={{ background: c.c, borderColor: c.c }}>{c.country}</span>
                  <p className="postcard__value">
                    {c.sym}{v == null ? '…' : v.toLocaleString('en-IN', { maximumFractionDigits: c.dp, minimumFractionDigits: c.dp })}
                  </p>
                  <p className="postcard__sub">in {c.unit}, from ₹{Number(debounced).toLocaleString('en-IN')}</p>
                  {debounced === 100 && <span className="chip" style={{ background: 'var(--cream)' }}>≈ {c.thing}</span>}
                </article>
              </div>
            );
          })}
        </div>
        <p className="fine-print">
          {rates?.date ? `Rates from the European Central Bank, ${rates.date}.` : 'Rates shown are examples.'} The site fetches today’s rate when you visit.
        </p>
      </div>
    </section>
  );
}

/* ───────────── 05 Badges ───────────── */
const badges = [
  ['badge-1000', '₹1,000 saved'], ['badge-upi', 'UPI Pro'], ['badge-imps', 'IMPS'], ['badge-neft', 'NEFT'],
  ['badge-rtgs', 'RTGS'], ['badge-sip', 'First SIP'], ['badge-locked', 'Locked'],
];
function Badges() {
  return (
    <section id="badges" className="section badges" aria-labelledby="badges-title">
      <div className="container text-center">
        <h2 id="badges-title" className="h-section mb-2 reveal">Earn badges as you learn</h2>
        <p className="lede mb-5 reveal">They pop in one by one, as you unlock them.</p>
        <ul className="badge-grid">
          {badges.map(([f, label], i) => (
            <li key={f} className="badge reveal reveal--pop" style={{ transitionDelay: `${i * 80}ms` }}>
              <img src={`${B}media/${f}.svg`} alt="" width="132" height="150" loading="lazy" />
              <span className={label === 'Locked' ? 'muted' : ''}>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── 04 Bhalu's gullak (savings calculator) ───────────── */
function Savings() {
  const [monthly, setMonthly] = useState(100);
  const [months, setMonths] = useState(12);
  const { total, saved, interest } = useMemo(() => {
    const r = 0.04 / 12;
    const tot = Math.round(monthly * ((1 + r) ** months - 1) / r);
    return { total: tot, saved: monthly * months, interest: tot - monthly * months };
  }, [monthly, months]);
  const label = months % 12 === 0 ? `${months / 12} year${months > 12 ? 's' : ''}` : `${months} month${months > 1 ? 's' : ''}`;
  return (
    <section id="savings" className="section savings" aria-labelledby="savings-title">
      <div className="container">
        <div className="savings__panel">
          <div className="row g-4 g-xl-5">
            <div className="col-12 col-lg-6 savings__copy">
              <h2 id="savings-title" className="h-section reveal">Bhalu’s gullak grows while you sleep.</h2>
              <p className="savings__body reveal">Money in a savings account earns interest: a small thank-you the bank pays for keeping it safe.</p>
              <div className="savings__art" aria-hidden="true">
                <img src={B + 'media/savings-blob.svg'} alt="" className="savings__blob" width="476" height="426" />
                <img src={B + 'media/bear-gullak.webp'} alt="" className="savings__bear" width="358" height="507" loading="lazy" />
                <span className="coin" style={{ left: '14%', top: '24%', '--s': '64px', '--r': '12deg' }}>₹</span>
                <span className="coin" style={{ left: '78%', top: '40%', '--s': '61px', '--r': '-10deg' }}>₹</span>
                <span className="coin" style={{ left: '72%', top: '78%', '--s': '40px', '--r': '-4deg' }}>₹</span>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="calc reveal">
                <h3 className="calc__title">Try it: grow your gullak</h3>
                <div className="calc__row">
                  <label id="sl-monthly" htmlFor="sl-monthly-input">I drop in every month</label>
                  <strong>₹{monthly.toLocaleString('en-IN')}</strong>
                </div>
                <Slider
                  value={monthly}
                  min={50}
                  max={2000}
                  step={50}
                  onChange={(_, v) => setMonthly(v)}
                  aria-labelledby="sl-monthly"
                  getAriaValueText={(v) => `₹${v}`}
                  slotProps={{ input: { id: 'sl-monthly-input' } }}
                  sx={{ color: 'var(--orange)', '& .MuiSlider-rail': { background: 'var(--orange)' } }}
                />
                <div className="calc__row">
                  <label id="sl-months" htmlFor="sl-months-input">For how long</label>
                  <strong>{months} month{months > 1 ? 's' : ''}</strong>
                </div>
                <Slider
                  value={months}
                  min={1}
                  max={36}
                  onChange={(_, v) => setMonths(v)}
                  aria-labelledby="sl-months"
                  getAriaValueText={(v) => `${v} months`}
                  slotProps={{ input: { id: 'sl-months-input' } }}
                  sx={{ color: 'var(--violet)', '& .MuiSlider-rail': { background: 'var(--violet)' } }}
                />
                <span className="chip" style={{ background: 'var(--sky-soft)' }}>Bank pays 4% a year on savings</span>
                <div className="calc__total" aria-live="polite">
                  <strong>₹{total.toLocaleString('en-IN')}</strong>
                  <span>after<br />{label}</span>
                </div>
                <p className="calc__split">₹{saved.toLocaleString('en-IN')} you saved&nbsp; + &nbsp;₹{interest.toLocaleString('en-IN')} the bank paid you</p>
                <div className="stacks" aria-hidden="true">
                  {Array.from({ length: months }, (_, i) => (
                    <i key={i} style={{ height: `${22 + (88 * (i + 1)) / months}px`, background: i === months - 1 ? 'var(--mint)' : 'var(--yellow)' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 07 Golden rules + Contact banner ───────────── */
const goldenRules = [
  ['Your PIN and OTP are yours alone.', 'Not for friends, not for a caller, not for Lomu.', 'var(--pink)', '2deg'],
  ['Banks never call to ask for your PIN.', 'If someone does, hang up and tell a grown-up.', 'var(--yellow)', '-2deg'],
  ['Check the name before you pay.', 'UPI shows who you are paying. Read it first.', 'var(--mint)', '1deg'],
  ['Something feels off? Pause.', 'Real banks never rush you.', 'var(--sky)', '-2deg'],
];
function Rules() {
  const { openContact } = useUi();
  return (
    <>
      <section id="rules" className="section rules" aria-labelledby="rules-title">
        <div className="container">
          <h2 id="rules-title" className="h-section reveal">Lomu’s four golden rules</h2>
          <ol className="row g-4 list-unstyled">
            {goldenRules.map(([t, b, c, r], i) => (
              <li key={t} className="col-12 col-sm-6 col-lg-3 reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="rule" style={{ background: c, '--r': r }}>
                  <span className="rule__num">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="parents" className="contact-band" aria-labelledby="parents-title">
        <div className="container position-relative">
          <div className="contact-band__copy">
            <h2 id="parents-title">Parent or teacher?</h2>
            <p>Ask us anything about Gullak, or bring Money Town to your classroom.</p>
            <Button variant="outlined" onClick={openContact}>Contact us</Button>
          </div>
          <div className="contact-band__fox" aria-hidden="true">
            <img src={B + 'media/fox-camera.webp'} alt="" width="328" height="312" loading="lazy" />
            <span className="ground" />
          </div>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  useReveal([]);
  return (
    <>
      <Hero />
      <Ways />
      <How />
      <GetStarted />
      <Learn />
      <World />
      <Badges />
      <Savings />
      <Rules />
    </>
  );
}
