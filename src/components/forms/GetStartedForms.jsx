import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import FormLabel from '@mui/material/FormLabel';
import Alert from '@mui/material/Alert';
import { formatINR, rules, useForm } from '../../lib/validation.js';
import { submitForm } from '../../lib/api.js';
import { useUi } from '../../lib/ui.js';
import { DateField, FormSummary, Mobile, Text } from './fields.jsx';

function Submit({ busy, children }) {
  return (
    <Button type="submit" variant="contained" disabled={busy} aria-busy={busy}>
      {busy ? <><CircularProgress size={18} color="inherit" sx={{ mr: 1 }} /> Sending…</> : children}
    </Button>
  );
}

function Head({ title, chip, chipColor = 'var(--violet-soft)', id }) {
  return (
    <div className="form-head">
      <h3 className="form-title" id={id}>{title}</h3>
      {chip && <span className="chip" style={{ background: chipColor }}>{chip}</span>}
    </div>
  );
}

/* ───────────── Open a Gullak (homepage tab = step 1; the rest is on /join) ───────────── */
export const classes = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
const step1 = {
  name: [rules.required, rules.name],
  dob: [rules.required, rules.age10to17],
  klass: [rules.required],
  mobile: [rules.required, rules.mobile],
  consent: [rules.checked],
};
export const JOIN_KEY = 'gullak:join';

export function OpenGullakForm() {
  const a = useForm('open', { name: '', dob: null, klass: '', mobile: '', consent: false }, step1);
  const navigate = useNavigate();
  const consent = a.field('consent');

  const next = (e) => {
    e.preventDefault();
    if (!a.validateAll()) return;
    const v = a.values;
    sessionStorage.setItem(JOIN_KEY, JSON.stringify({
      name: v.name, klass: v.klass, dob: v.dob?.format('YYYY-MM-DD'), mobile: v.mobile, consent: v.consent,
    }));
    navigate('/join?step=2');
  };

  return (
    <form className="form-step" onSubmit={next} noValidate>
      <Head title="Open a Gullak" chip="Step 1 of 3" />
      <FormSummary text={a.summary} />
      <div className="row g-4">
        <div className="col-12 col-md-6"><Text f={a.field('name')} label="Child’s name" autoComplete="name" placeholder="Riya Sharma" /></div>
        <div className="col-12 col-md-6">
          <DateField
            f={a.field('dob')}
            label="Date of birth"
            form={a}
            maxDate={dayjs().subtract(10, 'year')}
            minDate={dayjs().subtract(18, 'year')}
            openTo="year"
          />
        </div>
        <div className="col-12 col-md-6">
          <Text f={a.field('klass')} label="Class" select>
            {classes.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Text>
        </div>
        <div className="col-12 col-md-6"><Mobile f={a.field('mobile')} label="Parent’s mobile" form={a} /></div>
        <div className="col-12">
          <FormControlLabel
            control={
              <Checkbox
                id={consent.id}
                checked={a.values.consent}
                onChange={(e) => a.setValue('consent', e.target.checked)}
                onBlur={consent.onBlur}
                slotProps={{ input: { 'aria-describedby': consent.error ? `${consent.id}-err` : undefined, 'aria-invalid': consent.error } }}
              />
            }
            label="I agree to be the guardian on this account *"
          />
          {consent.error && <FormHelperText id={`${consent.id}-err`} error>{consent.helperText}</FormHelperText>}
        </div>
      </div>
      <div className="d-flex flex-wrap gap-3 align-items-center">
        <Submit busy={false}>Continue</Submit>
        <span className="form-hint">Takes 5 minutes</span>
      </div>
    </form>
  );
}

/* ───────────── Investment enquiry ───────────── */
const invSchema = {
  name: [rules.required, rules.name],
  email: [rules.required, rules.email],
  mobile: [rules.required, rules.mobile],
  amount: [rules.required],
  goal: [rules.required],
};
export function InvestmentForm({ onDone, titleId }) {
  const f = useForm('inv', { name: '', email: '', mobile: '', amount: '', goal: '', horizon: '3–5 yrs' }, invSchema);
  const [busy, setBusy] = useState(false);
  const { notify } = useUi();
  const submit = async (e) => {
    e.preventDefault();
    if (!f.validateAll()) return;
    setBusy(true);
    await submitForm('/api/enquiries', { type: 'investment', ...f.values });
    setBusy(false);
    f.reset();
    notify('Enquiry sent! We’ll call you within 2 working days.');
    onDone?.();
  };
  return (
    <form className="form-step" onSubmit={submit} noValidate>
      <Head title="Start a SIP for your child" chip="For grown-ups" chipColor="var(--mint)" id={titleId} />
      <FormSummary text={f.summary} />
      <div className="row g-4">
        <div className="col-12 col-md-6"><Text f={f.field('name')} label="Grown-up’s name" autoComplete="name" placeholder="Meera Sharma" /></div>
        <div className="col-12 col-md-6"><Text f={f.field('email')} label="Email" type="email" autoComplete="email" placeholder="meera@example.com" /></div>
        <div className="col-12 col-md-6"><Mobile f={f.field('mobile')} label="Mobile" form={f} /></div>
        <div className="col-12 col-md-6">
          <Text f={f.field('amount')} label="Monthly amount" select>
            {['₹500', '₹1,000', '₹2,500', '₹5,000'].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </Text>
        </div>
        <div className="col-12 col-md-6">
          <Text f={f.field('goal')} label="Goal" select>
            {['Education', 'Savings habit', 'Other'].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </Text>
        </div>
        <div className="col-12 col-md-6">
          <FormLabel id="inv-horizon" className="d-block mb-2">How long?</FormLabel>
          <ToggleButtonGroup exclusive aria-labelledby="inv-horizon" value={f.values.horizon} onChange={(_, v) => v && f.setValue('horizon', v)}>
            {['1–3 yrs', '3–5 yrs', '5+ yrs'].map((v) => <ToggleButton key={v} value={v}>{v}</ToggleButton>)}
          </ToggleButtonGroup>
        </div>
      </div>
      <p className="form-note">Mutual funds carry market risk. This is an enquiry, not an investment.</p>
      <div><Submit busy={busy}>Send enquiry</Submit></div>
    </form>
  );
}

/* ───────────── Loan enquiry ───────────── */
const loanSchema = {
  name: [rules.required, rules.name],
  email: [rules.required, rules.email],
  mobile: [rules.required, rules.mobile],
  type: [rules.required],
  amount: [rules.required, rules.amount(10000, 5000000)],
  city: [rules.required, rules.name],
};
export function LoanForm({ onDone, titleId }) {
  const f = useForm('loan', { name: '', email: '', mobile: '', type: '', amount: '', city: '' }, loanSchema);
  const [busy, setBusy] = useState(false);
  const { notify } = useUi();
  const submit = async (e) => {
    e.preventDefault();
    if (!f.validateAll()) return;
    setBusy(true);
    await submitForm('/api/enquiries', { type: 'loan', ...f.values, amount: Number(f.values.amount.replace(/\D/g, '')) });
    setBusy(false);
    f.reset();
    notify('Loan enquiry sent! An advisor will call you within 2 working days.');
    onDone?.();
  };
  return (
    <form className="form-step" onSubmit={submit} noValidate>
      <Head title="Ask about an education loan" chip="For grown-ups" chipColor="var(--mint)" id={titleId} />
      <FormSummary text={f.summary} />
      <div className="row g-4">
        <div className="col-12 col-md-6"><Text f={f.field('name')} label="Grown-up’s name" autoComplete="name" placeholder="Meera Sharma" /></div>
        <div className="col-12 col-md-6"><Text f={f.field('email')} label="Email" type="email" autoComplete="email" placeholder="meera@example.com" /></div>
        <div className="col-12 col-md-6"><Mobile f={f.field('mobile')} label="Mobile" form={f} /></div>
        <div className="col-12 col-md-6">
          <Text f={f.field('type')} label="Loan type" select>
            {['Education', 'School fees', 'Other'].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
          </Text>
        </div>
        <div className="col-12 col-md-6">
          <Text
            f={f.field('amount', { helper: '₹10,000 to ₹50,00,000' })}
            label="Amount needed"
            placeholder="3,00,000"
            onChange={(e) => f.setValue('amount', formatINR(e.target.value))}
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
              htmlInput: { inputMode: 'numeric' },
            }}
          />
        </div>
        <div className="col-12 col-md-6"><Text f={f.field('city')} label="City" autoComplete="address-level2" placeholder="Pune" /></div>
      </div>
      <div><Submit busy={busy}>Send enquiry</Submit></div>
    </form>
  );
}

/* ───────────── Sign in (login) ───────────── */
const signSchema = { user: [rules.required, rules.username], secret: [rules.required, rules.minLen(6)] };
export function SignInForm({ page = false, onSignedIn }) {
  const f = useForm(page ? 'login' : 'signin', { user: '', secret: '' }, signSchema);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState(false);
  const { notify, signIn } = useUi();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setWrong(false);
    if (!f.validateAll()) return;
    setBusy(true);
    await new Promise((r) => setTimeout(r, 600));
    setBusy(false);
    if (f.values.user.toLowerCase() !== 'riya.explores') {
      setWrong(true);
      document.getElementById(`${page ? 'login' : 'signin'}-secret`)?.closest('.field-shake')?.animate?.(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }],
        { duration: 240 },
      );
      return;
    }
    f.reset();
    signIn({ name: 'Riya', user: 'riya.explores' });
    notify('Welcome back, Riya! You have ₹2,450 in your Gullak.');
    if (onSignedIn) onSignedIn();
    else navigate('/my-gullak');
  };
  const col = page ? 'col-12' : 'col-12 col-md-6';
  return (
    <form className={`form-step ${page ? 'form-step--page' : ''}`} onSubmit={submit} noValidate>
      {page ? <h1 className="auth-title">Welcome back, explorer</h1> : <Head title="Welcome back, explorer" />}
      <FormSummary text={f.summary} />
      <div aria-live="assertive">{wrong && <Alert severity="error">That secret word didn’t match. Try again?</Alert>}</div>
      <div className="row g-4">
        <div className={col}>
          <Text f={f.field('user', { helper: 'Demo: riya.explores' })} label="Explorer name" autoComplete="username" placeholder="riya.explores" />
        </div>
        <div className={col}>
          <Text
            f={f.field('secret', { helper: page ? 'Tip: a secret word is like a PIN. Only you should know it.' : undefined })}
            label="Secret word"
            type={show ? 'text' : 'password'}
            autoComplete="current-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide secret word' : 'Show secret word'} edge="end" size="small">
                      <span aria-hidden="true" className="eye">{show ? 'Hide' : 'Show'}</span>
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </div>
      </div>
      <div className={page ? 'd-grid gap-4' : 'd-flex flex-wrap gap-3 align-items-center'}>
        <Submit busy={busy}>Sign in</Submit>
        <button type="button" className="text-link" onClick={() => navigate('/join')}>New here? Open my Gullak →</button>
      </div>
      {page && <p className="form-note">Under 18? A grown-up’s email is needed to open a Gullak.</p>}
    </form>
  );
}
