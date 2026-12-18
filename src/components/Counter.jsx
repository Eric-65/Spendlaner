import styles from './Counter.module.css';

/** Bracketed counter: (06), or 03/04 when total is given. */
export default function Counter({ value, total }) {
  const pad = (n) => String(n).padStart(2, '0');
  const text = total ? `${pad(value)}/${pad(total)}` : `(${pad(value)})`;
  return (
    <span className={styles.counter} aria-label={total ? `${value} of ${total}` : `${value} items`}>
      {text}
    </span>
  );
}
