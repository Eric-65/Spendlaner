import { useId, useState } from 'react';
import styles from './Accordion.module.css';

/**
 * items: [{ title, body }]. numbered adds 01, 02 before each row.
 * icon: 'circle' (filled round toggle) or 'plus' (plain + after the title).
 */
export default function Accordion({ items, numbered = false, icon = 'circle', size = 'md' }) {
  const [open, setOpen] = useState(null);
  const base = useId();
  return (
    <ul className={`${styles.list} ${styles[size]}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <li key={item.title} className={styles.item} data-open={isOpen || undefined}>
            <h3 className={styles.heading}>
              <button
                id={btnId}
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {numbered && <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>}
                <span className={styles.title}>{item.title}</span>
                <span className={`${styles.icon} ${styles[icon]}`} aria-hidden="true">
                  <span />
                  <span />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className={styles.panel}>
              <div className={styles.inner}>
                <p className={styles.body}>{item.body}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
