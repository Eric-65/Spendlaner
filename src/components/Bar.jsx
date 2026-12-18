/** Horizontal usage bar. */
export default function Bar({ value, max, label }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const tone = pct >= 90 ? 'var(--c-refused)' : pct >= 70 ? 'var(--c-waiting)' : 'var(--c-accent)';
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      style={{ height: 6, borderRadius: 99, background: 'var(--line)', overflow: 'hidden' }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          background: tone,
          borderRadius: 99,
          transition: 'width var(--dur-slow) var(--ease-out)',
        }}
      />
    </div>
  );
}
