/*
 * Mock data for the owner dashboard. TESTNET ONLY, not real.
 * Shapes match the future API exactly (see build prompt section 6):
 *   Agent    {id, name, publicKey, laneId, status}
 *   Lane     {id, merchants[{origin, payTo, asset, maxPrice}], perCallCap, dailyCap, approvalThreshold}
 *   Payment  {id, agentId, origin, payTo, asset, amount, status, txHash, createdAt, idempotencyKey}
 *   Approval {id, paymentId, expiresAt, state}
 *   Crew     {id, name, agentIds, cap, spent}
 *   Alert    {id, kind, message, createdAt}
 *
 * Numbers follow the v3 milestone demo: market-brief costs 0.05 XLM, per-call
 * cap 0.10, daily cap 0.25, a 0.50 call waits for approval, two agents share a crew cap.
 *
 * Addresses and hashes are placeholders: made-up strings that are not valid
 * Stellar keys and hold no funds. Amounts are decimal strings.
 */

export const NETWORK = 'stellar:testnet';

// Placeholder G-address: 56 chars, deliberately not a valid checksum.
const addr = (tag) => `G${tag.toUpperCase().padEnd(55, 'X')}`.slice(0, 56);
const hash = (n) => n.toString(16).padStart(8, '0').repeat(8);

const now = Date.now();
const minutesAgo = (m) => new Date(now - m * 60_000).toISOString();
const minutesFromNow = (m) => new Date(now + m * 60_000).toISOString();

export const account = {
  address: `C${'SPENDLANERDEMOACCOUNT'.padEnd(55, 'X')}`.slice(0, 56),
  balances: { USDC: '42.50', XLM: '5.00' },
};

export const lanes = [
  {
    id: 'lane_research',
    merchants: [
      {
        origin: 'https://brief.example',
        payTo: addr('BRIEF'),
        asset: 'XLM',
        maxPrice: '0.05',
      },
      {
        origin: 'https://papers.example',
        payTo: addr('PAPERS'),
        asset: 'XLM',
        maxPrice: '0.10',
      },
    ],
    perCallCap: '0.10',
    dailyCap: '0.25',
    approvalThreshold: '0.10',
  },
  {
    id: 'lane_ops',
    merchants: [
      {
        origin: 'https://compute.example',
        payTo: addr('COMPUTE'),
        asset: 'USDC',
        maxPrice: '2.00',
      },
      {
        origin: 'https://storage.example',
        payTo: addr('STORAGE'),
        asset: 'USDC',
        maxPrice: '0.50',
      },
    ],
    perCallCap: '2.00',
    dailyCap: '10.00',
    approvalThreshold: '2.00',
  },
];

export const agents = [
  {
    id: 'agt_scout',
    name: 'Scout',
    publicKey: addr('SCOUT'),
    laneId: 'lane_research',
    status: 'active',
  },
  {
    id: 'agt_quill',
    name: 'Quill',
    publicKey: addr('QUILL'),
    laneId: 'lane_research',
    status: 'active',
  },
  {
    id: 'agt_ledger',
    name: 'Ledger',
    publicKey: addr('LEDGER'),
    laneId: 'lane_ops',
    status: 'active',
  },
  {
    id: 'agt_relay',
    name: 'Relay',
    publicKey: addr('RELAY'),
    laneId: 'lane_ops',
    status: 'paused',
  },
];

const p = (id, agentId, origin, payToTag, asset, amount, status, mins, idem, tx = null) => ({
  id,
  agentId,
  origin,
  payTo: addr(payToTag),
  asset,
  amount,
  status,
  txHash: tx,
  createdAt: minutesAgo(mins),
  idempotencyKey: idem,
});

export const payments = [
  p(
    'pay_001',
    'agt_scout',
    'https://brief.example',
    'BRIEF',
    'XLM',
    '0.05',
    'paid',
    2,
    'idem_001',
    hash(1),
  ),
  p(
    'pay_002',
    'agt_scout',
    'https://brief.example',
    'BRIEF',
    'XLM',
    '0.05',
    'paid',
    6,
    'idem_002',
    hash(2),
  ),
  p(
    'pay_003',
    'agt_quill',
    'https://brief.example',
    'BRIEF',
    'XLM',
    '0.05',
    'paid',
    9,
    'idem_003',
    hash(3),
  ),
  p(
    'pay_004',
    'agt_scout',
    'https://brief.example',
    'ATTACKER',
    'XLM',
    '0.05',
    'refused_by_lane',
    12,
    'idem_004',
  ),
  p(
    'pay_005',
    'agt_quill',
    'https://brief.example',
    'BRIEF',
    'XLM',
    '0.05',
    'duplicate_blocked',
    14,
    'idem_003',
  ),
  p(
    'pay_006',
    'agt_scout',
    'https://papers.example',
    'PAPERS',
    'XLM',
    '0.50',
    'waiting_approval',
    1,
    'idem_006',
  ),
  p(
    'pay_007',
    'agt_ledger',
    'https://compute.example',
    'COMPUTE',
    'USDC',
    '1.80',
    'paid',
    25,
    'idem_007',
    hash(7),
  ),
  p(
    'pay_008',
    'agt_ledger',
    'https://compute.example',
    'COMPUTE',
    'USDC',
    '4.00',
    'waiting_approval',
    3,
    'idem_008',
  ),
  p(
    'pay_009',
    'agt_ledger',
    'https://storage.example',
    'STORAGE',
    'USDC',
    '0.40',
    'paid',
    48,
    'idem_009',
    hash(9),
  ),
  p(
    'pay_010',
    'agt_quill',
    'https://unknown-vendor.example',
    'UNKNOWN',
    'XLM',
    '0.08',
    'refused_by_lane',
    70,
    'idem_010',
  ),
  p(
    'pay_011',
    'agt_scout',
    'https://brief.example',
    'BRIEF',
    'XLM',
    '0.05',
    'paid',
    95,
    'idem_011',
    hash(11),
  ),
];

export const approvals = [
  { id: 'apr_001', paymentId: 'pay_006', expiresAt: minutesFromNow(9), state: 'pending' },
  { id: 'apr_002', paymentId: 'pay_008', expiresAt: minutesFromNow(6), state: 'pending' },
];

export const crews = [
  {
    id: 'crew_research',
    name: 'Research crew',
    agentIds: ['agt_scout', 'agt_quill'],
    cap: '0.40',
    spent: '0.20',
  },
  {
    id: 'crew_ops',
    name: 'Ops crew',
    agentIds: ['agt_ledger', 'agt_relay'],
    cap: '15.00',
    spent: '2.20',
  },
];

export const alerts = [
  {
    id: 'alr_001',
    kind: 'new_payee',
    message: 'Quill tried to pay a payee outside its lane: unknown-vendor.example.',
    createdAt: minutesAgo(70),
  },
  {
    id: 'alr_002',
    kind: 'payee_mismatch',
    message:
      'brief.example asked Scout to pay a different address than its lane allows. Refused before signing.',
    createdAt: minutesAgo(12),
  },
  {
    id: 'alr_003',
    kind: 'spend_velocity',
    message: 'Scout made 4 paid calls in 10 minutes, faster than usual.',
    createdAt: minutesAgo(2),
  },
];

export const signers = [
  {
    id: 'sig_001',
    kind: 'passkey',
    label: 'Passkey on this device',
    addedAt: minutesAgo(60 * 24 * 3),
  },
];

export const apiKeys = [
  {
    id: 'key_001',
    label: 'Local dev',
    prefix: 'sl_test_4f2a',
    createdAt: minutesAgo(60 * 24 * 6),
    lastUsedAt: minutesAgo(30),
  },
  {
    id: 'key_002',
    label: 'Cron sidecar',
    prefix: 'sl_test_9c1e',
    createdAt: minutesAgo(60 * 24 * 20),
    lastUsedAt: null,
  },
];
