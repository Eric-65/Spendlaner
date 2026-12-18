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
 * Addresses and hashes are placeholders: made-up strings that are not valid
 * Stellar keys and hold no funds. Amounts are decimal strings (USDC / XLM).
 */

export const NETWORK = 'testnet';

// Placeholder G-address: 56 chars, deliberately not a valid checksum.
const addr = (tag) => `G${tag.toUpperCase().padEnd(55, 'X')}`.slice(0, 56);
const hash = (n) => n.toString(16).padStart(8, '0').repeat(8);

const now = Date.now();
const minutesAgo = (m) => new Date(now - m * 60_000).toISOString();
const minutesFromNow = (m) => new Date(now + m * 60_000).toISOString();

export const balances = { USDC: '1250.00', XLM: '480.50' };

export const lanes = [
  {
    id: 'lane_research',
    merchants: [
      {
        origin: 'https://api.searchdata.example',
        payTo: addr('SEARCHDATA'),
        asset: 'USDC',
        maxPrice: '0.05',
      },
      { origin: 'https://papers.example', payTo: addr('PAPERS'), asset: 'USDC', maxPrice: '0.25' },
    ],
    perCallCap: '0.50',
    dailyCap: '25.00',
    approvalThreshold: '5.00',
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
        asset: 'XLM',
        maxPrice: '10.00',
      },
    ],
    perCallCap: '5.00',
    dailyCap: '100.00',
    approvalThreshold: '20.00',
  },
  {
    id: 'lane_content',
    merchants: [
      { origin: 'https://images.example', payTo: addr('IMAGES'), asset: 'USDC', maxPrice: '0.40' },
    ],
    perCallCap: '1.00',
    dailyCap: '15.00',
    approvalThreshold: '3.00',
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
    id: 'agt_ledger',
    name: 'Ledger',
    publicKey: addr('LEDGER'),
    laneId: 'lane_ops',
    status: 'active',
  },
  {
    id: 'agt_quill',
    name: 'Quill',
    publicKey: addr('QUILL'),
    laneId: 'lane_content',
    status: 'paused',
  },
  {
    id: 'agt_relay',
    name: 'Relay',
    publicKey: addr('RELAY'),
    laneId: 'lane_ops',
    status: 'active',
  },
];

export const payments = [
  {
    id: 'pay_001',
    agentId: 'agt_scout',
    origin: 'https://api.searchdata.example',
    payTo: addr('SEARCHDATA'),
    asset: 'USDC',
    amount: '0.05',
    status: 'paid',
    txHash: hash(1),
    createdAt: minutesAgo(3),
    idempotencyKey: 'idem_001',
  },
  {
    id: 'pay_002',
    agentId: 'agt_ledger',
    origin: 'https://compute.example',
    payTo: addr('COMPUTE'),
    asset: 'USDC',
    amount: '1.80',
    status: 'paid',
    txHash: hash(2),
    createdAt: minutesAgo(11),
    idempotencyKey: 'idem_002',
  },
  {
    id: 'pay_003',
    agentId: 'agt_scout',
    origin: 'https://unknown-vendor.example',
    payTo: addr('UNKNOWN'),
    asset: 'USDC',
    amount: '0.10',
    status: 'refused_by_lane',
    txHash: null,
    createdAt: minutesAgo(18),
    idempotencyKey: 'idem_003',
  },
  {
    id: 'pay_004',
    agentId: 'agt_ledger',
    origin: 'https://compute.example',
    payTo: addr('COMPUTE'),
    asset: 'USDC',
    amount: '24.00',
    status: 'waiting_approval',
    txHash: null,
    createdAt: minutesAgo(2),
    idempotencyKey: 'idem_004',
  },
  {
    id: 'pay_005',
    agentId: 'agt_ledger',
    origin: 'https://compute.example',
    payTo: addr('COMPUTE'),
    asset: 'USDC',
    amount: '1.80',
    status: 'duplicate_blocked',
    txHash: null,
    createdAt: minutesAgo(10),
    idempotencyKey: 'idem_002',
  },
  {
    id: 'pay_006',
    agentId: 'agt_relay',
    origin: 'https://storage.example',
    payTo: addr('STORAGE'),
    asset: 'XLM',
    amount: '6.50',
    status: 'paid',
    txHash: hash(6),
    createdAt: minutesAgo(42),
    idempotencyKey: 'idem_006',
  },
  {
    id: 'pay_007',
    agentId: 'agt_scout',
    origin: 'https://papers.example',
    payTo: addr('PAPERS'),
    asset: 'USDC',
    amount: '7.50',
    status: 'waiting_approval',
    txHash: null,
    createdAt: minutesAgo(4),
    idempotencyKey: 'idem_007',
  },
  {
    id: 'pay_008',
    agentId: 'agt_quill',
    origin: 'https://images.example',
    payTo: addr('IMAGES'),
    asset: 'USDC',
    amount: '0.40',
    status: 'paid',
    txHash: hash(8),
    createdAt: minutesAgo(95),
    idempotencyKey: 'idem_008',
  },
];

export const approvals = [
  { id: 'apr_001', paymentId: 'pay_004', expiresAt: minutesFromNow(8), state: 'pending' },
  { id: 'apr_002', paymentId: 'pay_007', expiresAt: minutesFromNow(5), state: 'pending' },
];

export const crews = [
  {
    id: 'crew_research',
    name: 'Research crew',
    agentIds: ['agt_scout', 'agt_quill'],
    cap: '40.00',
    spent: '12.35',
  },
  {
    id: 'crew_ops',
    name: 'Ops crew',
    agentIds: ['agt_ledger', 'agt_relay'],
    cap: '150.00',
    spent: '61.10',
  },
];

export const alerts = [
  {
    id: 'alr_001',
    kind: 'new_payee',
    message: 'Scout tried to pay a payee outside its lane: unknown-vendor.example.',
    createdAt: minutesAgo(18),
  },
  {
    id: 'alr_002',
    kind: 'spend_velocity',
    message: 'Ledger spent 3x its usual hourly rate.',
    createdAt: minutesAgo(9),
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
    label: 'CI runner',
    prefix: 'sl_test_9c1e',
    createdAt: minutesAgo(60 * 24 * 20),
    lastUsedAt: null,
  },
];
