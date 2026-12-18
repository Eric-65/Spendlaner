import { imageSlots, slotPath, slotSrcSet } from '../lib/imageSlots.js';

/** Responsive <picture> (AVIF + WebP srcset) for a ready image slot. */
export default function Picture({
  slot,
  alt,
  sizes = '100vw',
  priority = false,
  className,
  imgClassName,
}) {
  const meta = imageSlots[slot];
  const [w, h] = meta.size.split('×').map(Number);
  const widths = meta.widths ?? [];
  const fallback = widths.length
    ? slotPath(slot, 'webp', widths.find((x) => x >= 1280) ?? widths.at(-1))
    : slotPath(slot, 'webp');
  return (
    <picture className={className}>
      {widths.length > 0 && (
        <source type="image/avif" srcSet={slotSrcSet(slot, 'avif')} sizes={sizes} />
      )}
      {widths.length > 0 && (
        <source type="image/webp" srcSet={slotSrcSet(slot, 'webp')} sizes={sizes} />
      )}
      <img
        className={imgClassName}
        src={fallback}
        alt={alt}
        width={w}
        height={h}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
}
