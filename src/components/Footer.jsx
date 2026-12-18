import { Link } from 'react-router';
import Button from './Button.jsx';
import styles from './Footer.module.css';

const links = [
  { label: 'Docs', href: '#docs' },
  { label: 'Dashboard', to: '/app/connect' },
  { label: 'GitHub', href: 'https://github.com/eric-65/spendlaner' },
  { label: 'Changelog', href: '#changelog' },
  { label: 'Legal', href: '#legal' },
];
// TODO: real social handles.
const socials = [
  { label: 'X', href: '#x' },
  { label: 'Discord', href: '#discord' },
  { label: 'GitHub', href: 'https://github.com/eric-65/spendlaner' },
];

export default function Footer() {
  return (
    <footer className={`${styles.footer} tone-black`}>
      <div className="container">
        <div className={styles.contact}>
          <h2 className={styles.line}>Tell us what your agents pay for.</h2>
          <Button href="mailto:hello@spendlaner.example" arrow>
            Get in touch
          </Button>
        </div>
        <div className={styles.rows}>
          <nav aria-label="Footer">
            <ul className={styles.links}>
              {links.map((l) => (
                <li key={l.label}>
                  {l.to ? <Link to={l.to}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                </li>
              ))}
            </ul>
          </nav>
          <ul className={styles.links} aria-label="Social">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.small}>
          Testnet preview. Built on Stellar, OpenZeppelin smart accounts and x402.
        </p>
      </div>
      <p className={styles.wordmark} aria-hidden="true">
        Spendlaner
      </p>
    </footer>
  );
}
