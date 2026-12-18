import Card from '../../components/Card.jsx';
import CopyButton from '../../components/CopyButton.jsx';
import { useSpendlaner } from '../../hooks/useSpendlaner.js';
import { timeAgo } from '../../lib/format.js';
import s from './app.module.css';

// Preview of the planned interfaces. Package names and endpoints are placeholders.
const snippets = (account) => [
  {
    title: 'TypeScript SDK',
    note: 'Drop-in fetch that pays x402 challenges inside the agent’s lane.',
    code: `import { Spendlaner } from '@spendlaner/sdk';

const spendlaner = new Spendlaner({
  network: 'stellar:testnet',
  account: '${account}',
  agentSecret: process.env.SPENDLANER_AGENT_SECRET,
});

const res = await spendlaner.fetch('https://brief.example/api/market-brief', {
  idempotencyKey: crypto.randomUUID(), // a retry never pays twice
});`,
  },
  {
    title: 'MCP server',
    note: 'Tools: pay_and_fetch, wallet_status, spend_history. Keys never leave the server.',
    code: `{
  "mcpServers": {
    "spendlaner": {
      "command": "npx",
      "args": ["-y", "@spendlaner/mcp"],
      "env": {
        "SPENDLANER_NETWORK": "stellar:testnet",
        "SPENDLANER_ACCOUNT": "${account}",
        "SPENDLANER_AGENT_SECRET": "<agent secret>"
      }
    }
  }
}`,
  },
  {
    title: 'REST sidecar',
    note: 'For server-side and scheduled agents in any language.',
    code: `curl -X POST http://localhost:4022/v1/pay-and-fetch \\
  -H "Authorization: Bearer <api key>" \\
  -H "Idempotency-Key: $(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://brief.example/api/market-brief","maxAmount":"0.05"}'`,
  },
];

export default function Developers() {
  const { data, loading } = useSpendlaner('getDevelopers');
  if (loading && !data) return <p className={s.muted}>Loading…</p>;

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Developers</h1>
          <p className={s.lede}>
            Three ways in, one set of lanes. Preview: names and endpoints may change before release.
          </p>
        </div>
      </div>

      {snippets(data.account.address).map((sn) => (
        <Card key={sn.title} style={{ display: 'grid', gap: 'var(--sp-3)' }}>
          <div className={`${s.row} ${s.between}`}>
            <div>
              <h2 style={{ fontSize: 'var(--fs-lg)' }}>{sn.title}</h2>
              <p className={`${s.small} ${s.muted}`}>{sn.note}</p>
            </div>
            <CopyButton text={sn.code} label={`Copy`} />
          </div>
          {/* Focusable so keyboard users can scroll wide code. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <pre className={s.code} tabIndex={0} aria-label={`${sn.title} snippet`}>
            <code>{sn.code}</code>
          </pre>
        </Card>
      ))}

      <Card>
        <h2 className={s.cardTitle}>API keys</h2>
        <div className={s.tableWrap} style={{ border: 0 }}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Label</th>
                <th scope="col">Key</th>
                <th scope="col">Created</th>
                <th scope="col">Last used</th>
              </tr>
            </thead>
            <tbody>
              {data.apiKeys.map((k) => (
                <tr key={k.id}>
                  <td>{k.label}</td>
                  <td className={s.mono}>{k.prefix}…</td>
                  <td>{timeAgo(k.createdAt)}</td>
                  <td>{k.lastUsedAt ? timeAgo(k.lastUsedAt) : 'Never'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`${s.small} ${s.muted}`}>Mock keys. They do not work anywhere.</p>
      </Card>
    </div>
  );
}
