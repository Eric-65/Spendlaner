// Marketing copy. Stat lines marked TODO are honest placeholders until real testnet runs exist.

export const builtOn = [
  { name: 'Stellar', note: 'Network' },
  { name: 'Soroban', note: 'Smart contracts' },
  { name: 'OpenZeppelin', note: 'Smart accounts + policies' },
  { name: 'x402', note: 'Pay per request' },
  { name: 'MPP', note: 'Machine payments' },
  { name: 'Passkeys', note: 'WebAuthn signing' },
];

export const steps = [
  {
    title: 'Give each agent a lane',
    body: 'Pick the merchants it may pay, a cap per call, a cap per day and the amount that needs your approval.',
  },
  {
    title: 'Agents pay per call over x402',
    body: 'When an API answers 402 Payment Required, the agent pays from your smart account inside its lane. No prompt, no waiting.',
  },
  {
    title: 'Big payments wait for your passkey',
    body: 'Anything over your threshold pauses. One tap grants a single-use voucher for that payee and amount, valid for about 10 minutes.',
  },
];

export const features = [
  {
    title: 'Approval lane',
    slot: 'feature-approval',
    stat: 'Every payment over your threshold waited for a tap in testnet runs', // TODO: real number
    tags: ['Passkey', 'Vouchers', 'On-chain'],
    hue: 210,
    alt: 'A hand holding a phone, thumb on the home button',
  },
  {
    title: 'Merchant lanes',
    slot: 'feature-merchants',
    stat: '0 payments to unlisted payees in testnet runs', // TODO: real number
    tags: ['Allow-list', 'Origin binding', 'x402'],
    hue: 320,
    alt: 'Light trails along separate road lanes at night',
  },
  {
    title: 'Crew budgets',
    slot: 'feature-crews',
    stat: '0 overspend in testnet runs', // TODO: real number
    tags: ['Shared cap', 'Multi-agent'],
    hue: 30,
    alt: 'A team around a table covered in notebooks and sticky notes',
  },
  {
    title: 'Safe retries',
    slot: 'feature-retries',
    stat: '0 double payments on retried calls in testnet runs', // TODO: real number
    tags: ['Idempotency', 'Client'],
    hue: 150,
    alt: 'A woman with a guitar walking into a spiralling tunnel of light',
  },
  {
    title: 'Audit and alerts',
    slot: 'feature-audit',
    stat: 'Every 402 challenge and payment logged from RPC events', // TODO: confirm once wired
    tags: ['RPC events', 'Alerts'],
    hue: 260,
    alt: 'A tablet showing charts beside a coffee cup',
  },
  {
    title: 'Works everywhere',
    slot: 'feature-everywhere',
    stat: 'One lane, three ways in: SDK, MCP and REST', // TODO: confirm once shipped
    tags: ['SDK', 'MCP', 'REST'],
    hue: 90,
    alt: 'A laptop, phone and tablet on a wooden desk',
  },
];

export const services = [
  {
    title: 'Per-call caps',
    body: 'No single payment can go above the amount you set, checked by the contract.',
  },
  {
    title: 'Daily limits',
    body: 'A rolling daily cap per agent, enforced on-chain by the OpenZeppelin spending-limit policy.',
  },
  {
    title: 'Payee allow-lists',
    body: 'Each API origin maps to one payee, asset and max price. Anything else is refused before signing.',
  },
  {
    title: 'Approval vouchers',
    body: 'Over-threshold payments wait for your passkey, then pass once against a short-lived voucher.',
  },
  {
    title: 'Crew caps',
    body: 'Several agents share one budget that none of them can push past.',
  },
  {
    title: 'Spend history',
    body: 'Every challenge, payment and refusal, with links to the transaction on Stellar.',
  },
];

export const faqs = [
  {
    title: 'What is a lane?',
    body: 'A lane is the set of rules for one agent: which merchants it may pay (an API origin mapped to a payee address, asset and max price), a per-call cap, a daily cap and an approval threshold. The caps and the payee list are enforced by your smart account on Stellar when the payment is authorized.',
  },
  {
    title: 'Who holds the keys?',
    body: 'You hold the owner key, as a passkey on your device or in your Stellar wallet. Each agent gets its own key, and that key can only make payments its lane allows. A leaked agent key cannot raise its own limits.',
  },
  {
    title: 'What happens when an agent hits a limit?',
    body: 'Payments that break a lane are refused: by the client before signing, and by the contract if they get that far. Payments over your approval threshold pause until you approve them with your passkey. Approving creates a one-time voucher for that payee and amount, valid for about 10 minutes.',
  },
  {
    title: 'Which assets work?',
    body: 'XLM and USDC on Stellar, paid through each token’s Stellar Asset Contract.',
  },
  {
    title: 'Does it work with my agent framework?',
    body: 'If your agent makes HTTP calls, yes. Use the TypeScript SDK (spendlaner.fetch()), add the MCP server to any MCP client, or call the REST sidecar from other languages and scheduled jobs.',
  },
  {
    title: 'Is it live on mainnet?',
    body: 'Not yet. Spendlaner runs on Stellar testnet. Parts it builds on, such as the passkey kit and the OpenZeppelin agent-wallet signer, are unaudited demos, so mainnet comes after an audit.',
  },
];

export const avatars = [
  { name: 'Ada', hue: 30, slot: 'avatar-1' },
  { name: 'Bo', hue: 200, slot: 'avatar-2' },
  { name: 'Cy', hue: 320, slot: 'avatar-3' },
  { name: 'Di', hue: 140, slot: 'avatar-4' },
];
