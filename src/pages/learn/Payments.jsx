import { useEffect, useRef, useState } from 'react';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

const B = import.meta.env.BASE_URL;

const ways = [
  { id: 'NEFT', full: 'National Electronic Funds Transfer', text: 'Sent in batches, every 30 minutes.', bg: 'var(--violet-soft)', chip: 'var(--violet-soft)', art: 'badge-neft', r: '2deg' },
  { id: 'IMPS', full: 'Immediate Payment Service', text: 'Instant, any time, to any account.', bg: 'var(--sky-soft)', chip: 'var(--sky-soft)', art: 'badge-imps', r: '-1deg' },
  { id: 'RTGS', full: 'Real Time Gross Settlement', text: 'Instant, for ₹2 lakh and above.', bg: '#C9EEDB', chip: 'var(--mint)', art: 'badge-rtgs', r: '1deg' },
  { id: 'UPI', full: 'Unified Payments Interface', text: 'Phone to phone with a UPI ID or QR.', bg: 'var(--pink)', chip: 'var(--pink)', art: 'badge-upi', r: '-2deg' },
];
const table = [
  ['NEFT', 'Every 30 min', '24×7', '₹1', 'No limit', 'School fees'],
  ['IMPS', 'Instant', '24×7', '₹1', '₹5 lakh', 'Urgent transfers'],
  ['RTGS', 'Instant', '24×7', '₹2 lakh', 'No limit', 'Very big amounts'],
  ['UPI', 'Instant', '24×7', '₹1', '₹1 lakh a day', 'Shops, canteen, friends'],
];
const cols = ['How fast', 'When', 'Smallest', 'Biggest', 'Best for'];

// Who finishes, and where, in each race (percent of the lane; null = parked).
const races = {
  sunday: {
    label: '₹500 · Sun 11 pm', title: <>Send ₹500 on Sunday at 11 pm.<br />Who gets there first?</>,
    lanes: { UPI: [100, '1st', '3 sec'], IMPS: [96, '2nd', '5 sec'], NEFT: [55, '3rd', 'next batch · up to 30 min'], RTGS: [null, '–', 'parked: RTGS needs ₹2 lakh or more'] },
  },
  big: {
    label: '₹5 lakh · Mon noon', title: <>Send ₹5 lakh on Monday at noon.<br />Who gets there first?</>,
    lanes: { RTGS: [100, '1st', 'instant'], IMPS: [97, '2nd', 'instant (at the ₹5 lakh limit)'], NEFT: [55, '3rd', 'next batch · up to 30 min'], UPI: [null, '–', 'parked: UPI stops at ₹1 lakh a day'] },
  },
  friend: {
    label: '₹50 · to a friend', title: <>Send ₹50 to a friend.<br />Who gets there first?</>,
    lanes: { UPI: [100, '1st', '2 sec, phone to phone'], IMPS: [94, '2nd', '5 sec, needs account number'], NEFT: [55, '3rd', 'next batch · up to 30 min'], RTGS: [null, '–', 'parked: RTGS needs ₹2 lakh or more'] },
  },
};
const laneColor = { UPI: 'var(--pink)', IMPS: 'var(--sky)', NEFT: 'var(--yellow)', RTGS: 'var(--mint)' };

function Race() {
  const [race, setRace] = useState('sunday');
  const [run, setRun] = useState(0);
  const [go, setGo] = useState(false);
  const ref = useRef(null);
  const r = races[race];

  // Start when the race is on screen; restart on "Race again" or a new scenario.
  useEffect(() => {
    setGo(false);
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        requestAnimationFrame(() => setGo(true));
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [race, run]);

  return (
    <section className="race" aria-labelledby="race-title" ref={ref}>
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-4 mb-5">
          <h2 id="race-title" className="race__title">{r.title}</h2>
          <ToggleButtonGroup exclusive value={race} onChange={(_, v) => v && setRace(v)} aria-label="Pick a race" className="pill-toggle">
            {Object.entries(races).map(([k, v]) => <ToggleButton key={k} value={k}>{v.label}</ToggleButton>)}
          </ToggleButtonGroup>
        </div>
        <ol className="list-unstyled race__lanes" aria-live="polite">
          {Object.entries(r.lanes).map(([id, [pos, place, note]]) => (
            <li key={`${race}-${run}-${id}`} className="lane">
              <span className="lane__tag" style={{ background: laneColor[id] }}>{id}</span>
              <div className="lane__track">
                <img
                  src={`${B}media/badge-${id.toLowerCase()}.svg`}
                  alt=""
                  width="66"
                  height="75"
                  className="lane__runner"
                  style={{ '--to': pos == null ? 0 : pos / 100, '--d': `${id === 'NEFT' ? 2.6 : pos === 100 ? 1 : 1.4}s` }}
                  data-go={go && pos != null ? '' : undefined}
                />
              </div>
              <p className="lane__place"><strong>{place}</strong><small>{note}</small></p>
            </li>
          ))}
        </ol>
        <div className="d-flex flex-wrap align-items-center gap-4 mt-4">
          <Button variant="contained" onClick={() => setRun((n) => n + 1)}>Race again</Button>
          <p className="race__fact">Fun fact: NEFT and RTGS now run 24×7, every day of the year.</p>
        </div>
      </div>
    </section>
  );
}

export default function Payments() {
  return (
    <>
      <section className="learn-hero" aria-labelledby="pay-title">
        <div className="container position-relative">
          <h1 id="pay-title" className="h-display learn-hero__title">Four ways to send money</h1>
          <img className="learn-hero__fox d-none d-md-block" src={B + 'media/fox-pay.webp'} alt="" width="220" height="254" aria-hidden="true" />
          <div className="row g-4 mt-2">
            {ways.map((w, i) => (
              <div key={w.id} className="col-12 col-sm-6 col-lg-3 reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <article className="way-card" style={{ '--r': w.r }}>
                  <div className="way-card__art" style={{ background: w.bg }}>
                    <img src={`${B}media/${w.art}.svg`} alt="" width="132" height="150" loading="lazy" />
                    <span className="way-card__stamp" aria-hidden="true">₹</span>
                  </div>
                  <h2 className="way-card__name">{w.id}</h2>
                  <p className="way-card__full">{w.full}</p>
                  <p className="way-card__text">{w.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="compare-title">
        <div className="container">
          <h2 id="compare-title" className="visually-hidden">Compare the four ways</h2>
          <div className="pay-table reveal">
            <table>
              <thead>
                <tr><th scope="col"><span className="visually-hidden">Way</span></th>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {table.map(([id, ...cells]) => (
                  <tr key={id}>
                    <th scope="row"><span className="chip" style={{ background: ways.find((w) => w.id === id).chip }}>{id}</span></th>
                    {cells.map((c, i) => <td key={cols[i]} data-label={cols[i]} className={i === 0 ? 'fw-bold' : ''}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fine-print">UPI for under-18s works through UPI Circle: a grown-up approves and sets the limit.</p>
        </div>
      </section>

      <Race />
    </>
  );
}
