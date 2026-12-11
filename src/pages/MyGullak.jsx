import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import CharacterVideo from '../components/CharacterVideo.jsx';
import { useReveal, useUi } from '../lib/ui.js';
import { onlyDigits } from '../lib/validation.js';

const B = import.meta.env.BASE_URL;
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

const family = [
  { who: 'Mum', why: 'Pocket money', amt: 200, c: 'var(--mint)' },
  { who: 'Nani', why: 'Birthday', amt: 1000, c: 'var(--pink)' },
  { who: 'Dad', why: 'Watered plants', amt: 200, c: 'var(--sky)' },
];
const startPots = [
  { name: 'Cricket bat', saved: 1200, goal: 2000, bg: '#FFEFC2', fill: 'var(--yellow)' },
  { name: 'Diwali gifts', saved: 300, goal: 1000, bg: '#FFDDE7', fill: 'var(--pink)' },
];
const myBadges = ['badge-1000', 'badge-upi', 'badge-imps', 'badge-neft'];

/** My Gullak · Dashboard (signed in). Pay with UPI opens the bottom pay sheet (MUI Drawer). */
export default function MyGullak() {
  const { user, signOut, notify, openDialog } = useUi();
  const navigate = useNavigate();
  const [balance, setBalance] = useState(2450);
  const [spent, setSpent] = useState(1020);
  const [pots, setPots] = useState(startPots);
  const [recent, setRecent] = useState([
    { what: 'School canteen', how: 'UPI · today', amt: -40 },
    { what: 'Stationery shop', how: 'UPI · yesterday', amt: -120 },
    { what: 'Cricket bat pot', how: 'Saved · Sun', amt: 100 },
  ]);
  const [pay, setPay] = useState(false);
  const [to, setTo] = useState('');
  const [amt, setAmt] = useState('');
  const [err, setErr] = useState({});
  useReveal([]);

  useEffect(() => {
    document.title = 'My Gullak · Gullak';
  }, []);

  const limit = 2000;
  const left = limit - spent;
  const pct = Math.round((spent / limit) * 100);

  const sendPay = (e) => {
    e.preventDefault();
    const n = Number(amt);
    const next = {};
    if (!to.trim()) next.to = 'Who are you paying? Type a UPI ID.';
    else if (!/^[a-z0-9.\-_]{2,}@[a-z]{2,}$/i.test(to.trim())) next.to = 'A UPI ID looks like shop@okbank.';
    if (!amt) next.amt = 'How much?';
    else if (n > left) next.amt = `That’s more than the ${inr(left)} left this month.`;
    else if (n > balance) next.amt = 'That’s more than your balance.';
    setErr(next);
    if (Object.keys(next).length) {
      document.getElementById(next.to ? 'pay-to' : 'pay-amt')?.focus();
      return;
    }
    setBalance((b) => b - n);
    setSpent((s) => s + n);
    setRecent((r) => [{ what: to.trim(), how: 'UPI · just now', amt: -n }, ...r].slice(0, 4));
    setPay(false);
    setTo('');
    setAmt('');
    notify(`Paid ${inr(n)} to ${to.trim()}. Mum gets a ping too.`);
  };

  const moveToPot = () => {
    if (balance < 100) return notify('You need ₹100 to move to a pot.', 'error');
    setBalance((b) => b - 100);
    setPots((p) => p.map((x, i) => (i === 0 ? { ...x, saved: Math.min(x.goal, x.saved + 100) } : x)));
    setRecent((r) => [{ what: 'Cricket bat pot', how: 'Saved · now', amt: 100 }, ...r].slice(0, 4));
    notify('Moved ₹100 to your Cricket bat pot.');
  };

  return (
    <div className="dash">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 dash__head">
          <h1 className="h-display mb-0">Hi {user?.name || 'Riya'}!</h1>
          <button type="button" className="text-link" onClick={() => { signOut(); navigate('/'); }}>Sign out</button>
        </div>

        <div className="row g-4 g-xl-5">
          <div className="col-12 col-lg-7">
            <section className="dcard dcard--balance" aria-labelledby="bal-label">
              <CharacterVideo name="fox-wink" width="460" height="586" className="dcard__fox d-none d-sm-block" />
              <p id="bal-label" className="dcard__label">My balance</p>
              <p className="dcard__big" aria-live="polite">{inr(balance)}</p>
              <p className="dcard__sub">{inr(left)} left to spend this month</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Button variant="outlined" onClick={() => setPay(true)}>Pay with UPI</Button>
                <Button variant="soft" className="btn-white" onClick={() => notify('Asked Mum and Dad. They’ll get a ping.')}>Ask family</Button>
                <Button variant="soft" className="btn-white" onClick={moveToPot}>Move to a pot</Button>
              </div>
            </section>
          </div>
          <div className="col-12 col-lg-5">
            <section className="dcard" aria-labelledby="limit-label">
              <p id="limit-label" className="dcard__label">Monthly limit</p>
              <div className="d-flex align-items-center gap-4 flex-wrap">
                <div className="ring" style={{ '--p': pct }} role="img" aria-label={`${pct}% of your monthly limit used`}>
                  <span>{pct}%</span>
                </div>
                <div>
                  <p className="dcard__mid">{inr(spent)}</p>
                  <p className="dcard__sub mb-3">spent of {inr(limit)}</p>
                  <span className="chip" style={{ background: 'var(--violet-soft)' }}>Set by Mum</span>
                  <p className="mt-3"><button type="button" className="text-link" onClick={() => notify('Asked Mum to change your limit.')}>Ask to change →</button></p>
                </div>
              </div>
            </section>
          </div>

          <div className="col-12 col-lg-5">
            <section className="dcard" aria-labelledby="fam-title">
              <h2 id="fam-title" className="dcard__title">From family</h2>
              <ul className="list-unstyled dlist">
                {family.map((f) => (
                  <li key={f.who}>
                    <span className="avatar" style={{ background: f.c }}>{f.who[0]}</span>
                    <span className="flex-grow-1"><strong>{f.who}</strong><small>{f.why}</small></span>
                    <span className="amt amt--in">+{inr(f.amt)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="col-12 col-lg-7">
            <section className="dcard dcard--pots" aria-labelledby="pots-title">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 id="pots-title" className="dcard__title mb-0">My pots</h2>
                <button type="button" className="text-link" onClick={() => notify('New pots are coming soon!', 'info')}>+ New pot</button>
              </div>
              <div className="row g-3">
                {pots.map((p) => (
                  <div className="col-12 col-sm-4" key={p.name}>
                    <div className="pot" style={{ background: p.bg, '--fill': p.fill, '--h': `${Math.round((p.saved / p.goal) * 100)}%` }}>
                      <h3>{p.name}</h3>
                      <p><strong>{inr(p.saved)}</strong><small>of {inr(p.goal)}</small></p>
                    </div>
                  </div>
                ))}
                <div className="col-12 col-sm-4">
                  <div className="pot pot--grow" style={{ '--fill': 'var(--mint)', '--h': '62%' }}>
                    <h3>Grow (SIP)</h3>
                    <button type="button" className="pot__ask" onClick={() => openDialog('investment', 'Share this with a grown-up. They fill it in.')}>Ask a grown-up to start →</button>
                    <p><strong>₹500</strong><small>+₹18 grown</small></p>
                  </div>
                </div>
              </div>
              <div className="dash__bear d-none d-xl-block" aria-hidden="true">
                <img src={B + 'media/bear-gullak.webp'} alt="" width="120" height="170" loading="lazy" />
              </div>
            </section>
          </div>

          <div className="col-12 col-lg-7">
            <section className="dcard" aria-labelledby="recent-title">
              <h2 id="recent-title" className="dcard__title">Recent</h2>
              <ul className="list-unstyled dlist dlist--recent" aria-live="polite">
                {recent.map((r, i) => (
                  <li key={`${r.what}-${i}`}>
                    <span className="flex-grow-1"><strong>{r.what}</strong><small>{r.how}</small></span>
                    <span className="amt">{r.amt < 0 ? `−${inr(-r.amt)}` : `${inr(r.amt)} →`}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="col-12 col-lg-5">
            <section className="dcard" aria-labelledby="badges-title">
              <div className="d-flex justify-content-between align-items-center">
                <h2 id="badges-title" className="dcard__title mb-0">My badges</h2>
                <span className="dcard__sub">4 of 12</span>
              </div>
              <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
                <ul className="list-unstyled mini-badges">
                  {myBadges.map((b) => <li key={b}><img src={`${B}media/${b}.svg`} alt="" width="66" height="75" /></li>)}
                  <li className="is-locked" aria-hidden="true">?</li>
                  <li className="is-locked" aria-hidden="true">?</li>
                </ul>
                <p className="dcard__sub">Next: Learn RTGS<br />to earn Vault Guard</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Drawer anchor="bottom" open={pay} onClose={() => setPay(false)} slotProps={{ paper: { className: 'pay-sheet', 'aria-labelledby': 'pay-title' } }}>
        <form onSubmit={sendPay} noValidate className="container" style={{ maxWidth: 560 }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 id="pay-title" className="dcard__title mb-0">Pay with UPI</h2>
            <IconButton className="dialog-close position-static" aria-label="Close" onClick={() => setPay(false)}>×</IconButton>
          </div>
          <div className="d-grid gap-3">
            <TextField id="pay-to" label="Pay to (UPI ID)" placeholder="canteen@okbank" value={to} onChange={(e) => setTo(e.target.value)}
              error={Boolean(err.to)} helperText={err.to || 'Check the name UPI shows before you pay.'} autoComplete="off" />
            <TextField id="pay-amt" label="Amount" placeholder="40" value={amt} onChange={(e) => setAmt(onlyDigits(e.target.value, 5))}
              error={Boolean(err.amt)} helperText={err.amt || `${inr(left)} left this month`}
              slotProps={{ input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> }, htmlInput: { inputMode: 'numeric' } }} />
            <Button type="submit" variant="contained">Pay</Button>
            <p className="form-note text-center mb-0">This is a demo. No real money moves.</p>
          </div>
        </form>
      </Drawer>
    </div>
  );
}
