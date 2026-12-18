import { Link } from 'react-router';
import Card from '../../components/Card.jsx';
import Meter from '../../components/Meter.jsx';
import Stat from '../../components/Stat.jsx';
import Tag from '../../components/Tag.jsx';
import { useSpendlaner } from '../../hooks/useSpendlaner.js';
import { amount, host, shortKey, STATUS, timeAgo } from '../../lib/format.js';
import s from './app.module.css';

const ALERT_LABEL = {
  new_payee: 'New payee',
  payee_mismatch: 'Payee mismatch',
  spend_velocity: 'Unusual spend speed',
};

export default function Overview() {
  const { data, loading } = useSpendlaner('getOverview');
  if (loading || !data) return <p className={s.muted}>Loading…</p>;

  const { account, crews, approvals, payments, alerts, agents } = data;
  const agentName = Object.fromEntries(agents.map((a) => [a.id, a.name]));
  const crew = crews[0];
  const recent = [...payments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Overview</h1>
          <p className={s.lede}>
            Smart account <span className={s.mono}>{shortKey(account.address, 6, 6)}</span> on{' '}
            {data.network}.
          </p>
        </div>
      </div>

      <div className={s.grid}>
        <Card>
          <Stat label="Balance · USDC" value={amount(account.balances.USDC)} hint="Testnet" />
        </Card>
        <Card>
          <Stat label="Balance · XLM" value={amount(account.balances.XLM)} hint="Testnet" />
        </Card>
        <Card>
          <Stat
            label="Pending approvals"
            value={approvals.length}
            hint={<Link to="/app/approvals">Review the queue</Link>}
          />
        </Card>
      </div>

      <div className={s.grid2}>
        <Card>
          <h2 className={s.cardTitle}>Recent payments</h2>
          <ul className={s.list}>
            {recent.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{agentName[p.agentId]}</strong> → {host(p.origin)}
                  <div className={`${s.small} ${s.muted}`}>{timeAgo(p.createdAt)}</div>
                </div>
                <div className={s.row}>
                  <span className={s.num}>{amount(p.amount, p.asset)}</span>
                  <Tag tone={STATUS[p.status].tone}>{STATUS[p.status].label}</Tag>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.small}>
            <Link to="/app/activity">All activity</Link>
          </p>
        </Card>
        <div className={s.page} style={{ gap: 'var(--sp-4)' }}>
          <Card>
            <h2 className={s.cardTitle}>Spent today · {crew.name}</h2>
            <div className={s.row} style={{ gap: 'var(--sp-5)' }}>
              <Meter
                value={Number(crew.spent)}
                max={Number(crew.cap)}
                label={`${crew.name} spent today versus cap`}
                display={`of ${crew.cap} XLM cap`}
              />
              <dl className={s.dl}>
                <dt>Spent</dt>
                <dd>{amount(crew.spent, 'XLM')}</dd>
                <dt>Crew cap</dt>
                <dd>{amount(crew.cap, 'XLM')}</dd>
                <dt>Agents</dt>
                <dd>{crew.agentIds.length}</dd>
              </dl>
            </div>
          </Card>
          <Card>
            <h2 className={s.cardTitle}>Alerts</h2>
            <ul className={s.list}>
              {alerts.map((a) => (
                <li key={a.id} style={{ display: 'grid', justifyContent: 'stretch' }}>
                  <div className={`${s.row} ${s.between}`}>
                    <Tag tone={a.kind === 'spend_velocity' ? 'waiting' : 'refused'}>
                      {ALERT_LABEL[a.kind] ?? a.kind}
                    </Tag>
                    <span className={`${s.small} ${s.muted}`}>{timeAgo(a.createdAt)}</span>
                  </div>
                  <p className={s.small}>{a.message}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
