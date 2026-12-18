import { imageSlots, slotPath } from '../lib/imageSlots.js';
import SlotLabel from './SlotLabel.jsx';
import styles from './ImageFrame.module.css';

/**
 * Framed image for a named slot (see lib/imageSlots.js).
 * Empty slots render a gradient placeholder labelled with where the image goes.
 */
export default function ImageFrame({ slot, alt, hue = 230, priority = false, className = '' }) {
  const meta = imageSlots[slot] ?? { ratio: '3 / 2', size: '1200×800' };
  const [w, h] = meta.size.split('×').map(Number);
  return (
    <div
      className={`${styles.frame} ${className}`}
      style={{ aspectRatio: meta.ratio, '--hue': hue }}
      data-slot={slot}
    >
      {meta.ready ? (
        <picture>
          <source type="image/avif" srcSet={slotPath(slot, 'avif')} />
          <img
            src={slotPath(slot, 'webp')}
            alt={alt}
            width={w}
            height={h}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </picture>
      ) : (
        <>
          <div className={styles.placeholder} role="img" aria-label={alt} />
          <SlotLabel slot={slot} />
        </>
      )}
    </div>
  );
}
