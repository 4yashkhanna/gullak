import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';

// Public files live under the site's base path (/ locally, /gullak/ on GitHub Pages).
const B = import.meta.env.BASE_URL;

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container text-center">
        <img src={B + 'media/fox-wave.webp'} alt="" width="280" height="314" />
        <h1 className="h-display">This street isn’t on the map.</h1>
        <p className="lede">Lomu looked everywhere. Let’s head back to town.</p>
        <Button variant="contained" component={Link} to="/">Go home</Button>
      </div>
    </section>
  );
}
