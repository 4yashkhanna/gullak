import { useEffect, useRef } from 'react';

// Public files live under the site's base path (/ locally, /gullak/ on GitHub Pages).
const B = import.meta.env.BASE_URL;

/**
 * Looping character animation (hand-off §7): muted, inline, decorative.
 * Plays only while on screen; with reduced motion it shows the still poster instead.
 * The clips have a white background, so `mix-blend-mode: multiply` (in CSS) lets the page colour show through.
 */
export default function CharacterVideo({ name, width, height, className = '', eager = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
      return undefined;
    }
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`char-video ${className}`}
      width={width}
      height={height}
      poster={`${B}media/${name}.webp`}
      autoPlay
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      <source src={`${B}media/${name}.webm`} type="video/webm" />
      <source src={`${B}media/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
