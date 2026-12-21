/**
 * Link to BeGood Finance (the separate finance site).
 *
 * 1. GET /api/finance/orders lets the finance site read orders, with a shared
 *    secret, so every website order becomes a GST invoice there.
 * 2. notifyFinance() nudges the finance site right after an order is placed or
 *    its status changes, so it syncs within seconds instead of waiting for its
 *    daily run. It never blocks or breaks checkout: failures are only logged.
 *
 * Env vars (Vercel, website project):
 *   FINANCE_SYNC_SECRET - long random string, same value on the finance site
 *   FINANCE_URL         - e.g. https://begood-finance.vercel.app
 */
import crypto from 'crypto'
import { waitUntil } from '@vercel/functions'

export function financeAuthorized(request) {
  const secret = process.env.FINANCE_SYNC_SECRET
  if (!secret) return false
  const given = request.headers.get('authorization') || ''
  const expected = `Bearer ${secret}`
  return given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}

// Only what an invoice needs. No user ids, affiliate data or internal notes.
export function orderForFinance(o) {
  return {
    orderId: o.orderId,
    createdAt: o.createdAt,
    updatedAt: o.updatedAt || null,
    shippedAt: o.shippedAt || null,
    deliveredAt: o.deliveredAt || null,
    status: o.status,
    paymentMethod: o.paymentMethod,
    paymentId: o.paymentId || null,
    customerName: o.customerName,
    phone: o.phone,
    email: o.email,
    address: o.address,
    city: o.city,
    state: o.state,
    pincode: o.pincode,
    products: (o.products || []).map((p) => ({
      id: p.id, name: p.name, quantity: p.quantity, price: p.price ?? p.variant?.price
    })),
    subtotal: o.subtotal,
    shippingFee: o.shippingFee,
    couponCode: o.couponCode || null,
    couponDiscount: o.couponDiscount || 0,
    totalAmount: o.totalAmount
  }
}

// Runs after the response is sent (waitUntil), so checkout is never slowed down.
export async function notifyFinance() {
  const url = process.env.FINANCE_URL
  const secret = process.env.FINANCE_SYNC_SECRET
  if (!url || !secret) return
  const nudge = fetch(`${url.replace(/\/$/, '')}/api/sync/website`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(20000)
  }).catch((e) => console.error('Finance sync nudge failed (the daily sync will catch up):', e?.message || e))
  try { waitUntil(nudge) } catch { /* not on Vercel: let it run */ }
}
