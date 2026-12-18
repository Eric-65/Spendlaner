import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../components/Button.jsx';
import SlotLabel from '../../components/SlotLabel.jsx';
import Picture from '../../components/Picture.jsx';
import { imageSlots } from '../../lib/imageSlots.js';
import s from './Connect.module.css';

/** Mock sign-in. Nothing is signed; both options just open the dashboard. */
export default function Connect() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(null);

  const go = (kind) => {
    setBusy(kind);
    setTimeout(() => navigate('/app', { viewTransition: true }), 700);
  };

  return (
    <main className={`${s.wrap} tone-dark`}>
      {imageSlots['connect-aurora'].ready ? (
        <>
          <Picture
            slot="connect-aurora"
            alt=""
            priority
            sizes="(max-aspect-ratio: 2268/1631) 139vh, 100vw"
            className={s.photo}
            imgClassName={s.photoImg}
          />
          <div className={s.scrim} aria-hidden="true" />
        </>
      ) : (
        <>
          <div className={s.aurora} aria-hidden="true" />
          <SlotLabel slot="connect-aurora" className={s.slot} />
        </>
      )}
      <div className={s.card}>
        <Link to="/" className={s.brand}>
          Spendlaner
        </Link>
        <h1 className={s.title}>Sign in to your lanes</h1>
        <p className={s.lede}>
          Your passkey is the owner key of your smart account. It stays on your device.
        </p>
        <div className={s.actions}>
          <Button onClick={() => go('passkey')} disabled={!!busy} arrow>
            {busy === 'passkey' ? 'Waiting for your passkey…' : 'Sign in with a passkey'}
          </Button>
          <Button variant="ghost" onClick={() => go('wallet')} disabled={!!busy}>
            {busy === 'wallet' ? 'Connecting…' : 'Connect a Stellar wallet'}
          </Button>
        </div>
        <p className={s.note}>
          Works with Varial (formerly Freighter) and other wallets in Stellar Wallets Kit.
          <br />
          Testnet preview: sign-in is mocked and no keys are created.
        </p>
      </div>
    </main>
  );
}
