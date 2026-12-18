import { Link } from 'react-router';
import styles from './Button.module.css';

/**
 * Pill button, optionally paired with a separate circle holding an arrow.
 * Renders a router Link (to), an anchor (href) or a button.
 */
export default function Button({
  to,
  href,
  children,
  variant = 'primary',
  arrow = false,
  size,
  className = '',
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant]} ${size ? styles[size] : ''} ${className}`;
  const inner = (
    <>
      <span className={styles.pill}>{children}</span>
      {arrow && (
        <span className={styles.circle} aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path
              d="M4.5 11.5l7-7M5.5 4.5h6v6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} viewTransition {...rest}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  );
}
