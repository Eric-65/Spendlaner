import { useState } from 'react';
import { useOutletContext } from 'react-router';
import Card from '../../components/Card.jsx';
import Tag from '../../components/Tag.jsx';
import { Segmented, Switch } from '../../components/Toggle.jsx';
import { useSpendlaner } from '../../hooks/useSpendlaner.js';
import { timeAgo } from '../../lib/format.js';
import s from './app.module.css';

export default function Settings() {
  const { theme, setTheme } = useOutletContext();
  const { data, loading } = useSpendlaner('getSettings');
  const [notify, setNotify] = useState({ approvals: true, newPayee: true, velocity: false });
  if (loading && !data) return <p className={s.muted}>Loading…</p>;

  return (
    <div className={s.page}>
      <div className={s.head}>
        <h1 className={s.title}>Settings</h1>
      </div>

      <Card style={{ display: 'grid', gap: 'var(--sp-3)' }}>
        <h2 className={s.cardTitle} style={{ margin: 0 }}>
          Network
        </h2>
        <Segmented
          label="Network"
          value="testnet"
          onChange={() => {}}
          options={[
            { value: 'testnet', label: 'Testnet' },
            { value: 'mainnet', label: 'Mainnet', disabled: true },
          ]}
        />
        <p className={`${s.small} ${s.muted}`}>Mainnet is disabled until after the audit.</p>
      </Card>

      <Card>
        <h2 className={s.cardTitle}>Owner signers</h2>
        <ul className={s.list}>
          {data.signers.map((sg) => (
            <li key={sg.id}>
              <span>{sg.label}</span>
              <span className={s.row}>
                <Tag tone="onchain">{sg.kind === 'passkey' ? 'Passkey' : 'Wallet'}</Tag>
                <span className={`${s.small} ${s.muted}`}>added {timeAgo(sg.addedAt)}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className={`${s.small} ${s.muted}`}>
          Adding a backup signer (second passkey or a Stellar wallet) comes with the contract
          integration.
        </p>
      </Card>

      <Card>
        <h2 className={s.cardTitle}>Notifications</h2>
        <Switch
          label="Payments waiting for approval"
          checked={notify.approvals}
          onChange={(v) => setNotify((n) => ({ ...n, approvals: v }))}
        />
        <Switch
          label="New or mismatched payee"
          checked={notify.newPayee}
          onChange={(v) => setNotify((n) => ({ ...n, newPayee: v }))}
        />
        <Switch
          label="Unusual spend speed"
          checked={notify.velocity}
          onChange={(v) => setNotify((n) => ({ ...n, velocity: v }))}
        />
      </Card>

      <Card style={{ display: 'grid', gap: 'var(--sp-3)' }}>
        <h2 className={s.cardTitle} style={{ margin: 0 }}>
          Theme
        </h2>
        <Segmented
          label="Theme"
          value={theme}
          onChange={setTheme}
          options={[
            { value: 'dark', label: 'Dark' },
            { value: 'light', label: 'Light' },
          ]}
        />
      </Card>
    </div>
  );
}
