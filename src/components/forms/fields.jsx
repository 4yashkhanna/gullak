import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import FormLabel from '@mui/material/FormLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Alert from '@mui/material/Alert';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { onlyDigits } from '../../lib/validation.js';

/** Wraps a field so it can shake once when it's the first invalid field on submit. */
export const Shake = ({ children }) => <div className="field-shake">{children}</div>;

export function Text({ f, label, ...rest }) {
  return (
    <Shake>
      <TextField {...f} label={label} {...rest} />
    </Shake>
  );
}

/** Indian mobile: +91 adornment, digits only, max 10. */
export function Mobile({ f, label, form }) {
  return (
    <Shake>
      <TextField
        {...f}
        label={label}
        type="tel"
        autoComplete="tel-national"
        placeholder="98765 43210"
        onChange={(e) => form.setValue(f.name, onlyDigits(e.target.value))}
        slotProps={{
          input: { startAdornment: <InputAdornment position="start">+91</InputAdornment> },
          htmlInput: { inputMode: 'numeric', maxLength: 10 },
        }}
      />
    </Shake>
  );
}

/** MUI DatePicker with our label above the field (same look as TextField). */
export function DateField({ f, label, form, ...rest }) {
  const helpId = `${f.id}-helper`;
  return (
    <Shake>
      <div className="date-field">
        <FormLabel htmlFor={f.id} required={f.required} error={false} className="date-field__label">
          {label}
        </FormLabel>
        <DatePicker
          value={f.value}
          onChange={(v) => form.setValue(f.name, v)}
          onClose={() => f.onBlur()}
          format="DD/MM/YYYY"
          enableAccessibleFieldDOMStructure={false}
          slotProps={{
            textField: {
              id: f.id,
              name: f.name,
              error: f.error,
              onBlur: f.onBlur,
              fullWidth: true,
              slotProps: { htmlInput: { 'aria-describedby': f.helperText ? helpId : undefined } },
            },
            popper: { className: 'gk-date-popper' },
          }}
          {...rest}
        />
        {f.helperText && (
          <FormHelperText id={helpId} error={f.error}>
            {f.helperText}
          </FormHelperText>
        )}
      </div>
    </Shake>
  );
}

export function FormSummary({ text }) {
  return (
    <div aria-live="assertive" className="form-summary">
      {text && <Alert severity="error">{text}</Alert>}
    </div>
  );
}
