import { useCallback, useRef, useState } from 'react';
import dayjs from 'dayjs';

const digits = (v) => String(v ?? '').replace(/\D/g, '');
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

// One rule set for every form on the site (hand-off §6.0). Each rule returns '' when valid.
export const rules = {
  required: (v) => (v === true || (v !== false && v != null && String(v).trim()) ? '' : 'This one’s needed.'),
  name: (v) => (!v || /^[A-Za-z .'-]{2,50}$/.test(String(v).trim()) ? '' : 'Please use letters only.'),
  email: (v) => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? '' : 'Check the part after @. It should look like name@example.com.'),
  mobile: (v) => {
    const d = digits(v);
    if (!d) return '';
    if (d.length !== 10) return `Mobile numbers have 10 digits. This one has ${d.length}.`;
    return /^[6-9]/.test(d) ? '' : 'Indian mobile numbers start with 6, 7, 8 or 9.';
  },
  minLen: (n) => (v) => (!v || String(v).trim().length >= n ? '' : `Please write at least ${n} characters.`),
  maxLen: (n) => (v) => (String(v ?? '').length <= n ? '' : `Keep it under ${n} characters.`),
  username: (v) => (!v || /^[A-Za-z0-9.]{3,20}$/.test(v) ? '' : 'Use 3–20 letters, numbers or dots.'),
  checked: (v) => (v ? '' : 'Please tick this to carry on.'),
  age10to17: (d) => {
    if (!d) return '';
    if (!dayjs.isDayjs(d) || !d.isValid()) return 'Use the format DD/MM/YYYY.';
    const a = dayjs().diff(d, 'year');
    if (a < 10) return 'Under 10? A grown-up opens this for you.';
    return a > 17 ? 'Gullak is for under-18s.' : '';
  },
  amount: (min, max) => (v) => {
    const n = Number(digits(v));
    return !digits(v) || (n >= min && n <= max) ? '' : `Enter between ${inr(min)} and ${inr(max)}.`;
  },
};

/**
 * Tiny form hook: errors show on blur and on submit, and clear as soon as the value is valid.
 * `field(name)` returns the props a MUI TextField needs, including aria wiring through helperText.
 */
export function useForm(formId, initial, schema) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [summary, setSummary] = useState('');
  const shown = useRef({});

  const check = useCallback(
    (name, value, all) => {
      for (const rule of schema[name] || []) {
        const msg = rule(value, all);
        if (msg) return msg;
      }
      return '';
    },
    [schema],
  );

  const setValue = (name, value) => {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      if (shown.current[name]) {
        const msg = check(name, value, next);
        setErrors((e) => ({ ...e, [name]: msg }));
        if (!msg) setSummary((s) => (s ? '' : s));
      }
      return next;
    });
  };

  const blur = (name) => () => {
    shown.current[name] = true;
    setErrors((e) => ({ ...e, [name]: check(name, values[name], values) }));
  };

  const validateAll = () => {
    const next = {};
    Object.keys(schema).forEach((k) => {
      shown.current[k] = true;
      const msg = check(k, values[k], values);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    const bad = Object.keys(next);
    if (bad.length) {
      setSummary(`Please fix the ${bad.length === 1 ? 'field' : `${bad.length} fields`} marked in red.`);
      requestAnimationFrame(() => {
        const el = document.getElementById(`${formId}-${bad[0]}`);
        el?.focus();
        el?.closest('.field-shake')?.animate?.(
          [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }],
          { duration: 200 },
        );
      })
    } else setSummary('');
    return bad.length === 0;
  };

  const reset = () => {
    shown.current = {};
    setValues(initial);
    setErrors({});
    setSummary('');
  };

  const field = (name, { helper } = {}) => ({
    id: `${formId}-${name}`,
    name,
    value: values[name],
    onChange: (e) => setValue(name, e.target.value),
    onBlur: blur(name),
    error: Boolean(errors[name]),
    helperText: errors[name] || helper || undefined,
    required: (schema[name] || []).includes(rules.required),
  });

  const isValid = Object.keys(schema).every((k) => !check(k, values[k], values));

  return { values, setValue, errors, field, blur, validateAll, reset, summary, isValid, check };
}

export const onlyDigits = (v, max = 10) => digits(v).slice(0, max);
export const formatINR = (v) => {
  const d = digits(v).slice(0, 8);
  return d ? Number(d).toLocaleString('en-IN') : '';
};
