// Sends a form to the Java backend when VITE_API_URL is set; otherwise (or if it's unreachable)
// keeps a copy in localStorage so the demo site always works without the server.
const API = import.meta.env.VITE_API_URL;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function submitForm(path, body) {
  const record = { ...body, createdAt: new Date().toISOString() };
  if (API) {
    try {
      const res = await fetch(`${API}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.status === 400) return { ok: false, fieldErrors: await res.json() };
      if (res.ok) return { ok: true };
    } catch {
      /* fall through to the offline copy */
    }
  }
  await wait(700);
  const key = `gullak:${path}`;
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  localStorage.setItem(key, JSON.stringify([...saved, record]));
  return { ok: true, offline: true };
}

// Live INR → JPY/USD/GBP/EUR rates (Frankfurter, ECB data). Cached for 12 hours.
const FALLBACK = { JPY: 1.74, USD: 0.0114, GBP: 0.0086, EUR: 0.0098 };
export async function getRates() {
  const key = 'gullak:rates';
  const cached = JSON.parse(localStorage.getItem(key) || 'null');
  if (cached && Date.now() - cached.at < 12 * 3600e3) return { rates: cached.rates, date: cached.date, live: true };
  try {
    const res = await fetch('https://api.frankfurter.dev/v1/latest?base=INR&symbols=JPY,USD,GBP,EUR');
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), rates: data.rates, date: data.date }));
    return { rates: data.rates, date: data.date, live: true };
  } catch {
    return { rates: cached?.rates || FALLBACK, date: cached?.date, live: false };
  }
}
