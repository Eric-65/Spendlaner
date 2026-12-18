import { useState } from 'react';
import Button from './Button.jsx';

export default function CopyButton({ text, label = 'Copy' }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <Button variant="ghost" size="small" onClick={copy} aria-live="polite">
      {done ? 'Copied' : label}
    </Button>
  );
}
