import styles from './Meter.module.css';

/** Radial meter (SVG). value and max are numbers. */
export default function Meter({ value, max, label, display }) {
  const pct = max > 0 ? Math.min(value / max, 1) : 0;
  const r = 52;
  const c = 2 * Math.PI * r;
  const tone =
    pct >= 0.9 ? 'var(--c-refused)' : pct >= 0.7 ? 'var(--c-waiting)' : 'var(--c-accent)';
  return (
    <figure className={styles.meter}>
      <svg viewBox="0 0 120 120" role="img" aria-label={`${label}: ${Math.round(pct * 100)}%`}>
        <circle cx="60" cy="60" r={r} className={styles.track} />
        <circle
          cx="60"
          cy="60"
          r={r}
          className={styles.bar}
          style={{ stroke: tone, strokeDasharray: c, strokeDashoffset: c * (1 - pct) }}
        />
      </svg>
      <figcaption className={styles.center}>
        <strong>{Math.round(pct * 100)}%</strong>
        <span>{display}</span>
      </figcaption>
    </figure>
  );
}
