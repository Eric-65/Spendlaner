import { imageSlots } from '../lib/imageSlots.js';
import Picture from './Picture.jsx';
import SlotLabel from './SlotLabel.jsx';
import styles from './ImageFrame.module.css';

/**
 * Framed image for a named slot (see lib/imageSlots.js).
 * Empty slots render a gradient placeholder labelled with where the image goes.
 */
export default function ImageFrame({ slot, alt, hue = 230, priority = false, className = '' }) {
  const meta = imageSlots[slot] ?? { ratio: '3 / 2', size: '1200×800' };
  return (
    <div
      className={`${styles.frame} ${className}`}
      style={{ aspectRatio: meta.ratio, '--hue': hue }}
      data-slot={slot}
    >
      {meta.ready ? (
        <Picture slot={slot} alt={alt} priority={priority} sizes="(min-width: 48rem) 50vw, 100vw" />
      ) : (
        <>
          <div className={styles.placeholder} role="img" aria-label={alt} />
          <SlotLabel slot={slot} />
        </>
      )}
    </div>
  );
}
