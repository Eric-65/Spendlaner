import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Button from './Button.jsx';
import styles from './Nav.module.css';

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'Questions' },
  { href: 'https://github.com/eric-65/spendlaner', label: 'GitHub' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <header className={`${styles.bar} tone-dark`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          Spendlaner
        </Link>
        <div className={styles.actions}>
          <Button to="/app/connect" variant="primary" className={styles.cta}>
            Open the dashboard
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className={`${styles.menu} tone-dark`}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
      >
        <div className={`container ${styles.menuTop}`}>
          <span className={styles.brand}>Spendlaner</span>
          <button
            type="button"
            className={`${styles.burger} ${styles.close}`}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <span />
            <span />
          </button>
        </div>
        <nav className="container" aria-label="Main">
          <ul className={styles.menuList}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/app/connect" viewTransition onClick={() => setOpen(false)}>
                Dashboard
              </Link>
            </li>
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
