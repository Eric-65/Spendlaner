import { useState } from 'react';
import Bar from '../../components/Bar.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import Drawer from '../../components/Drawer.jsx';
import Tag from '../../components/Tag.jsx';
import { api, useSpendlaner } from '../../hooks/useSpendlaner.js';
import { amount, shortKey, spentToday } from '../../lib/format.js';
import s from './app.module.css';

/** Which layer enforces each rule (from the v3 architecture). */
const ENFORCED = {
  merchants: {
    tone: 'client',
    label: 'Client-side',
    note: 'Origin → payee, asset and price are checked by the SDK before signing.',
  },
  payees: {
    tone: 'onchain',
    label: 'On-chain',
    note: 'The payee allow-list is enforced by the payment_guard policy.',
  },
  perCallCap: { tone: 'onchain', label: 'On-chain', note: 'payment_guard policy' },
  dailyCap: { tone: 'onchain', label: 'On-chain', note: 'OpenZeppelin spending_limit policy' },
  approvalThreshold: {
    tone: 'onchain',
    label: 'On-chain',
    note: 'Above it, a payment passes only against a live voucher.',
  },
};

const Badge = ({ rule }) => (
  <Tag tone={ENFORCED[rule].tone} title={ENFORCED[rule].note}>
    {ENFORCED[rule].label}
  </Tag>
);

export default function Agents() {
  const { data, loading, reload } = useSpendlaner('listAgents');
  const [editing, setEditing] = useState(null);
  if (loading && !data) return <p className={s.muted}>Loading…</p>;

  const { agents, lanes, payments } = data;
  const laneById = Object.fromEntries(lanes.map((l) => [l.id, l]));
  const lane = editing && laneById[editing];

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Agents and lanes</h1>
          <p className={s.lede}>
            Each agent has its own key and a lane: where it may pay, how much per call and per day,
            and when you must approve.
          </p>
        </div>
        <Button variant="ghost" disabled title="Coming with the contract integration">
          Add agent
        </Button>
      </div>

      <ul className={s.grid} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {agents.map((a) => {
          const l = laneById[a.laneId];
          const asset = l.merchants[0]?.asset ?? '';
          const used = spentToday(payments, a.id);
          return (
            <li key={a.id}>
              <Card interactive style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                <div className={`${s.row} ${s.between}`}>
                  <h2 style={{ fontSize: 'var(--fs-xl)' }}>{a.name}</h2>
                  <Tag tone={a.status === 'active' ? 'paid' : 'neutral'}>
                    {a.status === 'active' ? 'Active' : 'Paused'}
                  </Tag>
                </div>
                <p className={s.mono} title={a.publicKey}>
                  <span className="visually-hidden">Agent key </span>
                  {shortKey(a.publicKey, 6, 6)}
                </p>
                <dl className={s.dl}>
                  <dt>Per-call cap</dt>
                  <dd>{amount(l.perCallCap, asset)}</dd>
                  <dt>Daily cap</dt>
                  <dd>{amount(l.dailyCap, asset)}</dd>
                  <dt>Approval above</dt>
                  <dd>{amount(l.approvalThreshold, asset)}</dd>
                </dl>
                <div style={{ display: 'grid', gap: 'var(--sp-2)' }}>
                  <div className={`${s.row} ${s.between} ${s.small}`}>
                    <span className={s.muted}>Used today</span>
                    <span className={s.num}>
                      {amount(used)} / {amount(l.dailyCap, asset)}
                    </span>
                  </div>
                  <Bar
                    value={used}
                    max={Number(l.dailyCap)}
                    label={`${a.name} used today versus daily cap`}
                  />
                </div>
                <Button variant="ghost" size="small" onClick={() => setEditing(a.laneId)}>
                  Edit lane
                </Button>
              </Card>
            </li>
          );
        })}
      </ul>

      {lane && (
        <LaneEditor
          key={lane.id}
          lane={lane}
          agents={agents.filter((a) => a.laneId === lane.id)}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      )}
    </div>
  );
}

function LaneEditor({ lane, agents, onClose, onSaved }) {
  const [draft, setDraft] = useState(lane);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const setMerchant = (i, k, v) =>
    setDraft((d) => ({
      ...d,
      merchants: d.merchants.map((m, j) => (j === i ? { ...m, [k]: v } : m)),
    }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    await api.updateLane(draft);
    onSaved();
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={`Lane for ${agents.map((a) => a.name).join(' and ')}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="lane-form" disabled={saving}>
            {saving ? 'Saving…' : 'Save (mock)'}
          </Button>
        </>
      }
    >
      <form id="lane-form" onSubmit={save}>
        {agents.length > 1 && (
          <p className={`${s.small} ${s.muted}`} style={{ marginBottom: 'var(--sp-4)' }}>
            This lane is shared by {agents.length} agents. Changes apply to all of them.
          </p>
        )}

        <fieldset className={s.fieldset}>
          <legend>Allowed merchants</legend>
          <div className={s.row}>
            <span className={s.small}>Origin binding</span> <Badge rule="merchants" />
            <span className={s.small}>Payee list</span> <Badge rule="payees" />
          </div>
          {draft.merchants.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gap: 'var(--sp-2)',
                paddingBlock: 'var(--sp-3)',
                borderTop: '1px solid var(--line)',
              }}
            >
              <label className={s.field}>
                <span>Origin</span>
                <input
                  className={s.input}
                  value={m.origin}
                  onChange={(e) => setMerchant(i, 'origin', e.target.value)}
                />
              </label>
              <label className={s.field}>
                <span>→ Pay to (address)</span>
                <input
                  className={`${s.input} ${s.mono}`}
                  value={m.payTo}
                  onChange={(e) => setMerchant(i, 'payTo', e.target.value)}
                />
              </label>
              <div className={s.row} style={{ alignItems: 'end' }}>
                <label className={s.field} style={{ flex: 1 }}>
                  <span>Asset</span>
                  <select
                    className={s.select}
                    value={m.asset}
                    onChange={(e) => setMerchant(i, 'asset', e.target.value)}
                  >
                    <option>XLM</option>
                    <option>USDC</option>
                  </select>
                </label>
                <label className={s.field} style={{ flex: 1 }}>
                  <span>Max price</span>
                  <input
                    className={s.input}
                    inputMode="decimal"
                    value={m.maxPrice}
                    onChange={(e) => setMerchant(i, 'maxPrice', e.target.value)}
                  />
                </label>
                <Button
                  variant="danger"
                  size="small"
                  onClick={() =>
                    set(
                      'merchants',
                      draft.merchants.filter((_, j) => j !== i),
                    )
                  }
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
          <Button
            variant="ghost"
            size="small"
            onClick={() =>
              set('merchants', [
                ...draft.merchants,
                { origin: 'https://', payTo: '', asset: 'XLM', maxPrice: '0.05' },
              ])
            }
          >
            Add merchant
          </Button>
        </fieldset>

        <fieldset className={s.fieldset}>
          <legend>Caps</legend>
          {[
            ['perCallCap', 'Per-call cap'],
            ['dailyCap', 'Daily cap (rolling, about 1 day)'],
            ['approvalThreshold', 'Ask me to approve above'],
          ].map(([k, label]) => (
            <label key={k} className={s.field}>
              <span>
                {label} <Badge rule={k} />
              </span>
              <input
                className={s.input}
                inputMode="decimal"
                value={draft[k]}
                onChange={(e) => set(k, e.target.value)}
              />
            </label>
          ))}
        </fieldset>
        <p className={`${s.small} ${s.muted}`}>
          On a live account, saving asks for your passkey and updates the policies on-chain.
        </p>
      </form>
    </Drawer>
  );
}
