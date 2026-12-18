import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <main
      className="tone-dark"
      style={{
        minHeight: '100svh',
        display: 'grid',
        placeContent: 'center',
        gap: 'var(--sp-5)',
        padding: 'var(--gutter)',
        background: 'var(--bg)',
        color: 'var(--fg)',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: 'var(--fs-display)', letterSpacing: 'var(--tracking-display)' }}>
        Off the lane.
      </h1>
      <p style={{ color: 'var(--fg-muted)' }}>This page does not exist.</p>
      <div>
        <Button to="/" arrow>
          Back home
        </Button>
      </div>
    </main>
  );
}
