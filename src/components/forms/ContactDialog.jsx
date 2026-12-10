import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import useMediaQuery from '@mui/material/useMediaQuery';
import { rules, useForm } from '../../lib/validation.js';
import { submitForm } from '../../lib/api.js';
import { useUi } from '../../lib/ui.js';
import { FormSummary, Mobile, Text } from './fields.jsx';

const schema = {
  name: [rules.required, rules.name],
  email: [rules.required, rules.email],
  mobile: [rules.required, rules.mobile],
  message: [rules.required, rules.minLen(10), rules.maxLen(500)],
};
const initial = { role: 'Parent', name: '', email: '', mobile: '', message: '' };

export default function ContactDialog({ open, onClose, onExited }) {
  const fullScreen = useMediaQuery('(max-width:767.98px)');
  const form = useForm('contact', initial, schema);
  const { notify } = useUi();
  const [sending, setSending] = useState(false);

  const close = () => {
    if (!sending) onClose();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.validateAll()) return;
    setSending(true);
    const res = await submitForm('/api/contact', form.values);
    setSending(false);
    if (!res.ok) return;
    onClose();
    form.reset();
    notify('Sent! Bhalu is carrying it to our inbox.');
  };

  const len = form.values.message.length;

  return (
    <Dialog
      open={open}
      onClose={close}
      fullScreen={fullScreen}
      maxWidth={false}
      aria-labelledby="contact-title"
      aria-describedby="contact-intro"
      slotProps={{ transition: { onExited } }}
      className="gk-dialog"
    >
      <form className="dialog-body" onSubmit={submit} noValidate>
        <IconButton className="dialog-close" aria-label="Close" onClick={close}>
          ×
        </IconButton>
        <h2 id="contact-title" className="dialog-title">Say hello to the Gullak team</h2>
        <p id="contact-intro" className="dialog-intro">We reply within 2 school days. Fields marked * are needed.</p>

        <FormSummary text={form.summary} />

        <ToggleButtonGroup
          exclusive
          value={form.values.role}
          onChange={(_, v) => v && form.setValue('role', v)}
          aria-label="I am a"
          className="mb-1"
        >
          {['Parent', 'Teacher', 'Student'].map((r) => (
            <ToggleButton key={r} value={r}>{r}</ToggleButton>
          ))}
        </ToggleButtonGroup>

        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <Text f={form.field('name')} label="Your name" autoComplete="name" placeholder="Meera Shah" autoFocus />
          </div>
          <div className="col-12 col-sm-6">
            <Text f={form.field('email')} label="Email" type="email" autoComplete="email" placeholder="meera@example.com" />
          </div>
          <div className="col-12">
            <Mobile f={form.field('mobile')} label="Mobile number" form={form} />
          </div>
          <div className="col-12">
            <Text
              f={form.field('message', { helper: `${len}/500` })}
              label="Message"
              multiline
              minRows={4}
              placeholder="What would you like to ask?"
              slotProps={{ htmlInput: { maxLength: 500 } }}
            />
          </div>
        </div>

        <div className="d-flex flex-wrap gap-3 mt-2">
          <Button type="submit" variant="contained" disabled={sending} aria-busy={sending}>
            {sending ? <><CircularProgress size={18} color="inherit" sx={{ mr: 1 }} /> Sending…</> : 'Send message'}
          </Button>
          <Button variant="soft" onClick={close}>Cancel</Button>
        </div>
      </form>
    </Dialog>
  );
}
