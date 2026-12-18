import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Bar from '../../components/Bar.jsx';
import Card from '../../components/Card.jsx';
import { useSpendlaner } from '../../hooks/useSpendlaner.js';
import { amount, spentToday } from '../../lib/format.js';
import s from './app.module.css';

// Provisional series colours; replaced by token values after the design read.
const SERIES = ['var(--c-accent)', 'var(--c-paid)', 'var(--c-waiting)', 'var(--c-refused)'];

export default function Crews() {
  const { data, loading } = useSpendlaner('listCrews');
  if (loading && !data) return <p className={s.muted}>Loading…</p>;
  const { crews, agents, payments } = data;
  const agent = Object.fromEntries(agents.map((a) => [a.id, a]));

  return (
    <div className={s.page}>
      <div className={s.head}>
        <div>
          <h1 className={s.title}>Crew budgets</h1>
          <p className={s.lede}>
            A crew shares one cap across several agents. No agent can push the crew past it, even
            inside its own lane.
          </p>
        </div>
      </div>
      <div className={s.grid}>
        {crews.map((c) => {
          const asset = c.id === 'crew_ops' ? 'USDC' : 'XLM';
          const split = c.agentIds.map((id) => ({
            name: agent[id].name,
            value: spentToday(payments, id),
          }));
          const total = split.reduce((t, x) => t + x.value, 0);
          return (
            <Card key={c.id} style={{ display: 'grid', gap: 'var(--sp-4)' }}>
              <h2 style={{ fontSize: 'var(--fs-xl)' }}>{c.name}</h2>
              <div style={{ display: 'grid', gap: 'var(--sp-2)' }}>
                <div className={`${s.row} ${s.between} ${s.small}`}>
                  <span className={s.muted}>Shared cap</span>
                  <span className={s.num}>
                    {amount(c.spent)} / {amount(c.cap, asset)}
                  </span>
                </div>
                <Bar value={Number(c.spent)} max={Number(c.cap)} label={`${c.name} spent vs cap`} />
              </div>
              <figure style={{ margin: 0 }}>
                <figcaption className={`${s.small} ${s.muted}`}>Spend split today</figcaption>
                {total > 0 ? (
                  <div style={{ height: 180 }} aria-hidden="true">
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={split}
                          dataKey="value"
                          nameKey="name"
                          innerRadius="60%"
                          outerRadius="90%"
                          stroke="var(--raised)"
                          strokeWidth={2}
                          isAnimationActive={false}
                        >
                          {split.map((x, i) => (
                            <Cell key={x.name} fill={SERIES[i % SERIES.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(v) => amount(v, asset)}
                          contentStyle={{
                            background: 'var(--raised)',
                            border: '1px solid var(--line)',
                            borderRadius: 8,
                            color: 'var(--fg)',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <p className={s.empty}>No spend yet today.</p>
                )}
                <ul className={s.list}>
                  {split.map((x, i) => (
                    <li key={x.name}>
                      <span className={s.row} style={{ gap: 'var(--sp-2)' }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: SERIES[i % SERIES.length],
                          }}
                        />
                        {x.name}
                      </span>
                      <span className={s.num}>{amount(x.value, asset)}</span>
                    </li>
                  ))}
                </ul>
              </figure>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
