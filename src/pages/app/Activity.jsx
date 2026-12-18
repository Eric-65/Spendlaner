import { useMemo, useState } from 'react';
import Button from '../../components/Button.jsx';
import Tag from '../../components/Tag.jsx';
import { useSpendlaner } from '../../hooks/useSpendlaner.js';
import { amount, EXPLORER_TX, host, shortKey, STATUS, timeAgo, toCsv } from '../../lib/format.js';
import s from './app.module.css';

export default function Activity() {
  const { data, loading } = useSpendlaner('listActivity');
  const [f, setF] = useState({ agent: '', merchant: '', status: '' });

  const rows = useMemo(() => {
    if (!data) return [];
    return [...data.payments]
      .filter(
        (p) =>
          (!f.agent || p.agentId === f.agent) &&
          (!f.merchant || p.origin === f.merchant) &&
          (!f.status || p.status === f.status),
      )
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [data, f]);

  if (loading && !data) return <p className={s.muted}>Loading…</p>;
  const agentName = Object.fromEntries(data.agents.map((a) => [a.id, a.name]));
  const merchants = [...new Set(data.payments.map((p) => p.origin))];

  const exportCsv = () => {
    const csv = toCsv(rows, [
      'id',
      'agentId',
      'origin',
      'payTo',
      'asset',
      'amount',
      'status',
      'txHash',
      'createdAt',
      'idempotencyKey',
    ]);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), {
      href: url,
      download: 'spendlaner-activity-testnet.csv',
    });
    a.click();
    URL.revokeObjectURL(url);
  };

  const filter = (key, label, options) => (
    <label className={s.field}>
      <span>{label}</span>
      <select
        className={s.select}
        value={f[key]}
        onChange={(e) => setF((x) => ({ ...x, [key]: e.target.value }))}
      >
        <option value="">All</option>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Activity and audit</h1>
          <p className={s.lede}>
            Every 402 challenge and payment your agents saw, from Stellar RPC events.
          </p>
        </div>
        <Button variant="ghost" onClick={exportCsv}>
          Export CSV
        </Button>
      </div>

      <div className={s.grid}>
        {filter(
          'agent',
          'Agent',
          data.agents.map((a) => [a.id, a.name]),
        )}
        {filter(
          'merchant',
          'Merchant',
          merchants.map((m) => [m, host(m)]),
        )}
        {filter(
          'status',
          'Status',
          Object.entries(STATUS).map(([k, v]) => [k, v.label]),
        )}
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <caption className="visually-hidden">Payments and 402 challenges, newest first</caption>
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Agent</th>
              <th scope="col">Merchant</th>
              <th scope="col">Pay to</th>
              <th scope="col">Amount</th>
              <th scope="col">Status</th>
              <th scope="col">Transaction</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td>{timeAgo(p.createdAt)}</td>
                <td>{agentName[p.agentId]}</td>
                <td>{host(p.origin)}</td>
                <td className={s.mono}>{shortKey(p.payTo)}</td>
                <td className={s.num}>{amount(p.amount, p.asset)}</td>
                <td>
                  <Tag tone={STATUS[p.status].tone}>{STATUS[p.status].label}</Tag>
                </td>
                <td>
                  {p.txHash ? (
                    <a href={EXPLORER_TX + p.txHash} target="_blank" rel="noreferrer">
                      {shortKey(p.txHash, 6, 4)}
                      <span className="visually-hidden"> (opens Stellar Expert testnet)</span>
                    </a>
                  ) : (
                    <span className={s.muted}>None</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className={s.empty}>No activity matches these filters.</p>}
      </div>
      <p className={`${s.small} ${s.muted}`}>
        Mock data: transaction links point to Stellar Expert testnet but the hashes are
        placeholders.
      </p>
    </div>
  );
}
