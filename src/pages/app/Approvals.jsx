import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import Tag from '../../components/Tag.jsx';
import { useNow } from '../../hooks/useNow.js';
import { api, useSpendlaner } from '../../hooks/useSpendlaner.js';
import { amount, host, shortKey } from '../../lib/format.js';
import s from './app.module.css';

const MotionLi = motion.li;

function countdown(ms) {
  if (ms <= 0) return 'Expired';
  const m = Math.floor(ms / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

export default function Approvals() {
  const { data, loading } = useSpendlaner('listApprovals');
  const [handled, setHandled] = useState({});
  const [busy, setBusy] = useState(null);
  const [toast, setToast] = useState(null);
  const now = useNow(1000);

  if (loading && !data) return <p className={s.muted}>Loading…</p>;
  const { approvals, payments, agents, lanes } = data;
  const payment = Object.fromEntries(payments.map((p) => [p.id, p]));
  const agent = Object.fromEntries(agents.map((a) => [a.id, a]));
  const lane = Object.fromEntries(lanes.map((l) => [l.id, l]));
  const queue = approvals.filter((a) => !handled[a.id]);

  const act = async (a, kind) => {
    setBusy(a.id);
    if (kind === 'approve') {
      const { voucher } = await api.approve(a.id);
      setToast(
        `Voucher created: up to ${amount(voucher.maxAmount, voucher.asset)} to ${shortKey(voucher.payTo)}, valid for 10 minutes, single use.`,
      );
    } else {
      await api.decline(a.id);
      setToast('Payment declined. The agent gets a refusal.');
    }
    setBusy(null);
    setHandled((h) => ({ ...h, [a.id]: kind }));
    setTimeout(() => setToast(null), 5000);
  };

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Approvals</h1>
          <p className={s.lede}>
            Payments above an agent’s approval threshold wait here. Approving creates a one-time
            voucher for that payee and amount, valid for about 10 minutes.
          </p>
        </div>
      </div>

      <ul className={s.list} style={{ display: 'grid', gap: 'var(--sp-4)' }}>
        <AnimatePresence initial={false}>
          {queue.map((a) => {
            const p = payment[a.paymentId];
            const ag = agent[p.agentId];
            const l = lane[ag.laneId];
            const left = new Date(a.expiresAt).getTime() - now;
            return (
              <MotionLi
                key={a.id}
                layout
                exit={{ opacity: 0, x: 80, transition: { duration: 0.3 } }}
                style={{ display: 'block', padding: 0, border: 0 }}
              >
                <Card style={{ display: 'grid', gap: 'var(--sp-4)' }}>
                  <div className={`${s.row} ${s.between}`}>
                    <div>
                      <h2 style={{ fontSize: 'var(--fs-xl)' }}>
                        {amount(p.amount, p.asset)}{' '}
                        <span className={s.muted} style={{ fontSize: 'var(--fs-md)' }}>
                          to {host(p.origin)}
                        </span>
                      </h2>
                      <p className={`${s.small} ${s.muted}`}>
                        {ag.name} · pays <span className={s.mono}>{shortKey(p.payTo)}</span>
                      </p>
                    </div>
                    <Tag tone={left > 120000 ? 'waiting' : 'refused'}>
                      <span className="visually-hidden">Expires in </span>
                      <span className={s.num}>{countdown(left)}</span>
                    </Tag>
                  </div>
                  <p className={s.small}>
                    <span className={s.muted}>Reason: </span>
                    Above {ag.name}’s approval threshold of {amount(l.approvalThreshold, p.asset)}.
                  </p>
                  <div className={s.row}>
                    <Button
                      arrow
                      disabled={busy === a.id || left <= 0}
                      onClick={() => act(a, 'approve')}
                    >
                      {busy === a.id ? 'Waiting for passkey…' : 'Approve with passkey'}
                    </Button>
                    <Button
                      variant="danger"
                      disabled={busy === a.id}
                      onClick={() => act(a, 'decline')}
                    >
                      Decline
                    </Button>
                  </div>
                </Card>
              </MotionLi>
            );
          })}
        </AnimatePresence>
      </ul>
      {queue.length === 0 && (
        <Card className={s.empty}>Nothing waiting. Payments under your thresholds flow on.</Card>
      )}

      <div aria-live="polite">{toast && <div className={s.toast}>{toast}</div>}</div>
    </div>
  );
}
