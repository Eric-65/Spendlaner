import { imageSlots, slotPath } from '../lib/imageSlots.js';
import styles from './SlotLabel.module.css';

/** Visible label marking where a UI image goes. Shown only while the slot is empty. */
export default function SlotLabel({ slot, compact = false, className = '' }) {
  const meta = imageSlots[slot];
  if (!meta || meta.ready) return null;
  return (
    <span className={`${styles.label} ${compact ? styles.compact : ''} ${className}`}>
      <strong>IMAGE · {compact && slot.startsWith('avatar') ? 'avatar-1…4' : slot}</strong>
      {!compact && (
        <>
          <span>{meta.where}</span>
          <span>
            {slotPath(slot, '{avif,webp}')} · {meta.size}
          </span>
          <span className={styles.brief}>{meta.brief}</span>
        </>
      )}
    </span>
  );
}
