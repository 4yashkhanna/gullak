import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import dayjs from 'dayjs';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import CircularProgress from '@mui/material/CircularProgress';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import AuthLayout from '../components/AuthLayout.jsx';
import { DateField, FormSummary, Mobile, Text } from '../components/forms/fields.jsx';
import { classes, JOIN_KEY } from '../components/forms/GetStartedForms.jsx';
import { rules, useForm } from '../lib/validation.js';
import { submitForm } from '../lib/api.js';
import { useUi } from '../lib/ui.js';

const schema1 = { name: [rules.required, rules.name], klass: [rules.required], dob: [rules.required, rules.age10to17] };
const schema2 = {
  gName: [rules.required, rules.name],
  relation: [rules.required],
  email: [rules.required, rules.email],
  mobile: [rules.required, rules.mobile],
  consent: [rules.checked],
};
const labels = ['About you', 'Your grown-up', 'Done'];

const readDraft = () => {
  try {
    return JSON.parse(sessionStorage.getItem(JOIN_KEY)) || {};
  } catch {
    return {};
  }
};

/** Open a Gullak · Step 1–3 (`/join?step=1..3`). Values survive Back, a reload and the homepage "Continue". */
export default function Join() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { signIn, notify } = useUi();
  const draft = readDraft();
  const a = useForm('join1', { name: draft.name || '', klass: draft.klass || '', dob: draft.dob ? dayjs(draft.dob) : null }, schema1);
  const b = useForm('join2', {
    gName: draft.gName || '', relation: draft.relation || '', email: draft.email || '', mobile: draft.mobile || '', consent: Boolean(draft.consent),
  }, schema2);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  let step = Number(params.get('step')) || 1;
  // Step 2 needs step 1; step 3 needs a finished account.
  if (step === 2 && a.check('name', a.values.name, a.values) + a.check('klass', a.values.klass, a.values) + a.check('dob', a.values.dob, a.values)) step = 1;
  if (step === 3 && !done) step = Number(params.get('step')) === 3 ? 2 : step;
  const go = (n) => setParams({ step: String(n) });

  useEffect(() => {
    document.title = `Open a Gullak · Step ${step} of 3 · Gullak`;
    document.getElementById('join-step-title')?.focus({ preventScroll: true });
  }, [step]);

  const save = (extra) => sessionStorage.setItem(JOIN_KEY, JSON.stringify({
    ...readDraft(), name: a.values.name, klass: a.values.klass, dob: a.values.dob?.format?.('YYYY-MM-DD'), ...extra,
  }));

  const next1 = (e) => {
    e.preventDefault();
    if (!a.validateAll()) return;
    save();
    go(2);
  };
  const next2 = async (e) => {
    e.preventDefault();
    if (!b.validateAll()) return;
    save(b.values);
    setBusy(true);
    await submitForm('/api/accounts', {
      child: { name: a.values.name, dob: a.values.dob?.format('YYYY-MM-DD'), class: a.values.klass },
      guardian: { name: b.values.gName, relation: b.values.relation, email: b.values.email, mobile: b.values.mobile, consent: true },
    });
    setBusy(false);
    const first = a.values.name.trim().split(' ')[0].toLowerCase().replace(/[^a-z]/g, '') || 'you';
    setDone({ name: a.values.name, klass: a.values.klass, guardian: `${b.values.gName} (${b.values.relation})`, upi: `${first}@gullak` });
    sessionStorage.removeItem(JOIN_KEY);
    go(3);
  };
  const finish = () => {
    signIn({ name: done.name.split(' ')[0], user: done.upi.replace('@gullak', '') });
    notify('Your Gullak is open!');
    navigate('/my-gullak');
  };
  const consent = b.field('consent');

  const stepper = (
    <Stepper activeStep={step - 1} className="join-stepper" aria-label={`Step ${step} of 3`}>
      {labels.map((l, i) => (
        <Step key={l} completed={i < step - 1}>
          <StepLabel>{l}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );

  const panel = step === 3
    ? { title: 'You’re all set!', sub: 'Welcome to Gullak' }
    : { title: <>Your own account,<br />in 3 steps.</>, sub: `Step ${step} of 3` };

  return (
    <AuthLayout title={panel.title} sub={panel.sub}>
      {stepper}
      {step === 1 && (
        <form className="form-step form-step--page" onSubmit={next1} noValidate>
          <h1 className="auth-title" id="join-step-title" tabIndex={-1}>About you</h1>
          <FormSummary text={a.summary} />
          <div className="row g-4">
            <div className="col-12"><Text f={a.field('name')} label="Your full name" autoComplete="name" placeholder="Riya Sharma" /></div>
            <div className="col-12">
              <Text f={a.field('klass')} label="Class" select>
                {classes.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Text>
            </div>
            <div className="col-12">
              <DateField f={a.field('dob')} label="Date of birth" form={a} maxDate={dayjs().subtract(10, 'year')} minDate={dayjs().subtract(18, 'year')} openTo="year" />
            </div>
          </div>
          <div><Button type="submit" variant="contained">Continue</Button></div>
          <p className="form-note">Under 10? A grown-up opens this for you.</p>
        </form>
      )}
      {step === 2 && (
        <form className="form-step form-step--page" onSubmit={next2} noValidate>
          <h1 className="auth-title" id="join-step-title" tabIndex={-1}>Your grown-up</h1>
          <FormSummary text={b.summary} />
          <div className="row g-4">
            <div className="col-12"><Text f={b.field('gName')} label="Grown-up’s name" autoComplete="name" placeholder="Meera Sharma" /></div>
            <div className="col-12">
              <Text f={b.field('relation')} label="Relation" select>
                {['Mother', 'Father', 'Guardian', 'Other'].map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
              </Text>
            </div>
            <div className="col-12"><Text f={b.field('email')} label="Email" type="email" autoComplete="email" placeholder="meera@example.com" /></div>
            <div className="col-12"><Mobile f={b.field('mobile')} label="Mobile" form={b} /></div>
            <div className="col-12">
              <FormControlLabel
                control={
                  <Checkbox
                    id={consent.id}
                    checked={b.values.consent}
                    onChange={(e) => b.setValue('consent', e.target.checked)}
                    onBlur={consent.onBlur}
                    slotProps={{ input: { 'aria-describedby': consent.error ? `${consent.id}-err` : undefined, 'aria-invalid': consent.error } }}
                  />
                }
                label="I agree to be the guardian on this account *"
              />
              {consent.error && <FormHelperText id={`${consent.id}-err`} error>{consent.helperText}</FormHelperText>}
            </div>
          </div>
          <div className="d-flex flex-wrap gap-3">
            <Button variant="outlined" onClick={() => { save(b.values); go(1); }}>Back</Button>
            <Button type="submit" variant="contained" disabled={busy} aria-busy={busy}>
              {busy ? <><CircularProgress size={18} color="inherit" sx={{ mr: 1 }} /> Opening…</> : 'Continue'}
            </Button>
          </div>
        </form>
      )}
      {step === 3 && done && (
        <div className="form-step form-step--page" aria-live="polite">
          <h1 className="auth-title" id="join-step-title" tabIndex={-1}>Done! Your Gullak is open.</h1>
          <p className="lede">We’ve sent your grown-up a link to add money.</p>
          <div className="summary-card">
            <div><span>Name</span><strong>{done.name} · {done.klass}</strong></div>
            <div><span>Guardian</span><strong>{done.guardian}</strong></div>
            <div><span>UPI ID</span><strong>{done.upi}</strong></div>
          </div>
          <div><Button variant="contained" onClick={finish}>Go to My Gullak</Button></div>
        </div>
      )}
    </AuthLayout>
  );
}
