/*
 * Mock API. Same function names and return shapes the live client will have,
 * so swapping to real data only changes which module useSpendlaner() imports.
 */
import * as db from './data.js';

const delay = (ms = 150) => new Promise((r) => setTimeout(r, ms));
const clone = (v) => structuredClone(v);

export async function getOverview() {
  await delay();
  return clone({
    network: db.NETWORK,
    balances: db.balances,
    crews: db.crews,
    pendingApprovals: db.approvals.filter((a) => a.state === 'pending').length,
    payments: db.payments,
    alerts: db.alerts,
  });
}
export async function listAgents() {
  await delay();
  return clone(db.agents);
}
export async function listLanes() {
  await delay();
  return clone(db.lanes);
}
export async function listPayments() {
  await delay();
  return clone(db.payments);
}
export async function listApprovals() {
  await delay();
  return clone(db.approvals);
}
export async function listCrews() {
  await delay();
  return clone(db.crews);
}
export async function listAlerts() {
  await delay();
  return clone(db.alerts);
}
export async function listApiKeys() {
  await delay();
  return clone(db.apiKeys);
}

/** Mock: approving creates a voucher (payee, max amount, expires in 10 minutes). */
export async function approve(approvalId) {
  await delay(400);
  const approval = db.approvals.find((a) => a.id === approvalId);
  if (!approval) throw new Error(`Unknown approval ${approvalId}`);
  const payment = db.payments.find((p) => p.id === approval.paymentId);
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
  return clone(approval);
}
export async function updateLane(lane) {
  await delay(300);
  const i = db.lanes.findIndex((l) => l.id === lane.id);
  if (i === -1) throw new Error(`Unknown lane ${lane.id}`);
  db.lanes[i] = clone(lane);
  return clone(db.lanes[i]);
}
