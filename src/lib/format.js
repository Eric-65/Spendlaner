export const EXPLORER_TX = 'https://stellar.expert/explorer/testnet/tx/';

export const shortKey = (k = '', head = 4, tail = 4) =>
  k.length > head + tail + 1 ? `${k.slice(0, head)}…${k.slice(-tail)}` : k;

export const amount = (value, asset) => {
  const n = Number(value);
  const s = n.toLocaleString('en', {
    minimumFractionDigits: 2,
    maximumFractionDigits: n < 1 ? 4 : 2,
  });
  return asset ? `${s} ${asset}` : s;
};

export const host = (origin) => {
  try {
    return new URL(origin).host;
  } catch {
    return origin;
  }
};

export function timeAgo(iso) {
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

export const STATUS = {
  paid: { label: 'Paid', tone: 'paid' },
  refused_by_lane: { label: 'Refused by lane', tone: 'refused' },
  waiting_approval: { label: 'Waiting approval', tone: 'waiting' },
  duplicate_blocked: { label: 'Duplicate blocked', tone: 'neutral' },
};

const isToday = (iso) => new Date(iso).toDateString() === new Date().toDateString();

/** Sum of paid amounts today for an agent (single asset assumed per lane). */
export const spentToday = (payments, agentId) =>
  payments
    .filter((p) => p.agentId === agentId && p.status === 'paid' && isToday(p.createdAt))
    .reduce((t, p) => t + Number(p.amount), 0);

export function toCsv(rows, columns) {
  const esc = (v) => {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [columns.join(','), ...rows.map((r) => columns.map((c) => esc(r[c])).join(','))].join(
    '\n',
  );
}
