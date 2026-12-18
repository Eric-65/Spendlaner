/*
 * Mock API. Same function names and return shapes the live client will have,
 * so swapping to real data only changes which module useSpendlaner() imports.
 * Mutations change the in-memory data for this browser session only.
 */
import * as db from './data.js';

const delay = (ms = 120) => new Promise((r) => setTimeout(r, ms));
const clone = (v) => structuredClone(v);

export async function getOverview() {
  await delay();
  return clone({
    network: db.NETWORK,
    account: db.account,
    agents: db.agents,
    lanes: db.lanes,
    crews: db.crews,
    approvals: db.approvals.filter((a) => a.state === 'pending'),
    payments: db.payments,
    alerts: db.alerts,
  });
}

export async function listAgents() {
  await delay();
  return clone({ agents: db.agents, lanes: db.lanes, payments: db.payments });
}

export async function listApprovals() {
  await delay();
  return clone({
    approvals: db.approvals.filter((a) => a.state === 'pending'),
    payments: db.payments,
    agents: db.agents,
    lanes: db.lanes,
  });
}

export async function listCrews() {
  await delay();
  return clone({ crews: db.crews, agents: db.agents, payments: db.payments });
}

export async function listActivity() {
  await delay();
  return clone({ payments: db.payments, agents: db.agents });
}

export async function getDevelopers() {
  await delay();
  return clone({ apiKeys: db.apiKeys, account: db.account, network: db.NETWORK });
}

export async function getSettings() {
  await delay();
  return clone({ network: db.NETWORK, signers: db.signers });
}

/** Mock: approving creates a voucher (payee, max amount, expires in 10 minutes). */
export async function approve(approvalId) {
  await delay(500);
  const approval = db.approvals.find((a) => a.id === approvalId);
  if (!approval) throw new Error(`Unknown approval ${approvalId}`);
  const payment = db.payments.find((x) => x.id === approval.paymentId);
  approval.state = 'approved';
  return clone({
    approval,
    voucher: {
      payTo: payment.payTo,
      asset: payment.asset,
      maxAmount: payment.amount,
      expiresAt: new Date(Date.now() + 10 * 60_000).toISOString(),
    },
  });
}

export async function decline(approvalId) {
  await delay(250);
  const approval = db.approvals.find((a) => a.id === approvalId);
  if (!approval) throw new Error(`Unknown approval ${approvalId}`);
  approval.state = 'declined';
  const payment = db.payments.find((x) => x.id === approval.paymentId);
  payment.status = 'refused_by_lane';
  return clone(approval);
}

export async function updateLane(lane) {
  await delay(300);
  const i = db.lanes.findIndex((l) => l.id === lane.id);
  if (i === -1) throw new Error(`Unknown lane ${lane.id}`);
  db.lanes[i] = clone(lane);
  return clone(db.lanes[i]);
}
