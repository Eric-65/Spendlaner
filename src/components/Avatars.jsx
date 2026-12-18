import { imageSlots, slotPath } from '../lib/imageSlots.js';
import SlotLabel from './SlotLabel.jsx';
import styles from './Avatars.module.css';

/** Overlapping round avatars. people: [{ name, hue, slot }]. Initials until photos exist. */
export default function Avatars({ people, label }) {
  const slots = people.map((p) => p.slot).filter(Boolean);
  const anyEmpty = slots.some((s) => !imageSlots[s]?.ready);
  return (
    <div className={styles.row}>
      <ul className={styles.stack} aria-hidden="true">
        {people.map((p) => (
          <li key={p.name} style={{ '--hue': p.hue }}>
            {imageSlots[p.slot]?.ready ? (
              <img src={slotPath(p.slot)} alt="" width="96" height="96" loading="eager" />
            ) : (
              p.name.slice(0, 1)
            )}
          </li>
        ))}
      </ul>
      {label && <p className={styles.label}>{label}</p>}
      {anyEmpty && (
        <span className={styles.slotWrap}>
          <SlotLabel slot={slots[0]} compact />
          <span className="visually-hidden">Image slots {slots.join(', ')}</span>
        </span>
      )}
    </div>
  );
}
