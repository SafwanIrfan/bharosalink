import { createDemoJacketDeal, DEMO_DEAL_ID } from './seed';
import {
  AuditEventType,
  AuditLogEntry,
  calculateProtectionFee,
  CreateDealInput,
  Deal,
  DispatchProof,
  DisputeReport,
  formatPkr,
  UserRole,
} from './types';

export const DEALS_STORAGE_KEY = 'bharosalink_deals_v1';

type DealsMap = Record<string, Deal>;

function isBrowser(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.localStorage !== 'undefined'
  );
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function slugifyTitle(title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  return slug || 'deal';
}

function normalizeHandle(handle: string): string {
  const trimmed = handle.trim();
  if (!trimmed) return '@seller';
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

function deriveDisplayName(handle: string, explicitName?: string): string {
  if (explicitName && explicitName.trim()) {
    return explicitName.trim();
  }
  const clean = handle.replace(/^@/, '').split(/[._-]+/)[0] || 'Seller';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function createAuditEntry(
  actor: UserRole | 'system',
  actorName: string,
  action: AuditEventType,
  message: string
): AuditLogEntry {
  return {
    id: generateId('audit'),
    timestamp: new Date().toISOString(),
    actor,
    actorName,
    action,
    message,
  };
}

function getDefaultDealsMap(): DealsMap {
  return {
    [DEMO_DEAL_ID]: createDemoJacketDeal(),
  };
}

/**
 * Reads all deals from localStorage with safe SSR fallback.
 * Automatically seeds the demo-jacket deal if storage is empty or uninitialized.
 */
export function getDealsMap(): DealsMap {
  if (!isBrowser()) {
    return getDefaultDealsMap();
  }

  try {
    const raw = window.localStorage.getItem(DEALS_STORAGE_KEY);
    if (!raw) {
      const seeded = getDefaultDealsMap();
      saveDealsMap(seeded);
      return seeded;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      const seeded = getDefaultDealsMap();
      saveDealsMap(seeded);
      return seeded;
    }

    const deals = parsed as DealsMap;
    if (!deals[DEMO_DEAL_ID]) {
      deals[DEMO_DEAL_ID] = createDemoJacketDeal();
      saveDealsMap(deals);
    }

    return deals;
  } catch {
    return getDefaultDealsMap();
  }
}

/**
 * Persists the deals map to localStorage. No-ops safely during SSR.
 */
export function saveDealsMap(deals: DealsMap): void {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.setItem(DEALS_STORAGE_KEY, JSON.stringify(deals));
  } catch {
    // Ignore storage quota or private-mode security errors
  }
}

export function getAllDeals(): Deal[] {
  const deals = getDealsMap();
  return Object.values(deals).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getDealById(id: string): Deal | null {
  if (!id) return null;
  const deals = getDealsMap();
  return deals[id] ?? null;
}

export function createDeal(input: CreateDealInput): Deal {
  const now = new Date().toISOString();
  const handle = normalizeHandle(input.sellerHandle);
  const displayName = deriveDisplayName(handle, input.sellerDisplayName);
  const pricePkr = Math.max(0, Math.round(input.pricePkr));
  const protectionFeePkr = calculateProtectionFee(pricePkr);
  const id = `${slugifyTitle(input.title)}-${Math.random().toString(36).slice(2, 6)}`;

  const deal: Deal = {
    id,
    title: input.title.trim(),
    pricePkr,
    protectionFeePkr,
    totalLockedPkr: pricePkr + protectionFeePkr,
    deliveryWindow: input.deliveryWindow.trim() || '3 days',
    imageUrl: input.imageUrl.trim(),
    status: 'awaiting_payment',
    seller: {
      handle,
      displayName,
      completedDeals: 0,
      disputesCount: 0,
    },
    buyerName: input.buyerName?.trim() || 'Buyer',
    auditLog: [
      createAuditEntry(
        'seller',
        `${displayName} (${handle})`,
        'created',
        `Created protected deal link for ${formatPkr(pricePkr)}`
      ),
    ],
    createdAt: now,
    updatedAt: now,
  };

  const deals = getDealsMap();
  deals[deal.id] = deal;
  saveDealsMap(deals);
  return deal;
}

export function updateDeal(
  id: string,
  updater: (current: Deal) => Deal
): Deal | null {
  const deals = getDealsMap();
  const existing = deals[id];
  if (!existing) {
    return null;
  }

  const updated = updater(existing);
  deals[id] = updated;
  saveDealsMap(deals);
  return updated;
}

export function lockPayment(id: string, buyerName?: string): Deal | null {
  return updateDeal(id, (deal) => {
    if (deal.status !== 'awaiting_payment') {
      return deal;
    }
    const actorName = buyerName?.trim() || deal.buyerName || 'Buyer';
    const now = new Date().toISOString();

    return {
      ...deal,
      buyerName: actorName,
      status: 'payment_locked',
      updatedAt: now,
      auditLog: [
        ...deal.auditLog,
        createAuditEntry(
          'buyer',
          actorName,
          'payment_locked',
          `${actorName} locked ${formatPkr(deal.totalLockedPkr)} in escrow`
        ),
      ],
    };
  });
}

export function markDispatched(
  id: string,
  proof: Omit<DispatchProof, 'dispatchedAt'>
): Deal | null {
  return updateDeal(id, (deal) => {
    if (deal.status !== 'payment_locked') {
      return deal;
    }
    const now = new Date().toISOString();

    return {
      ...deal,
      status: 'dispatched',
      dispatchProof: {
        ...proof,
        dispatchedAt: now,
      },
      updatedAt: now,
      auditLog: [
        ...deal.auditLog,
        createAuditEntry(
          'seller',
          `${deal.seller.displayName} (${deal.seller.handle})`,
          'dispatched',
          `Marked as dispatched via ${proof.courier} (Tracking: ${proof.trackingNumber})`
        ),
      ],
    };
  });
}

export function confirmDelivery(id: string): Deal | null {
  return updateDeal(id, (deal) => {
    if (deal.status !== 'dispatched') {
      return deal;
    }
    const now = new Date().toISOString();

    return {
      ...deal,
      status: 'completed',
      seller: {
        ...deal.seller,
        completedDeals: deal.seller.completedDeals + 1,
      },
      updatedAt: now,
      auditLog: [
        ...deal.auditLog,
        createAuditEntry(
          'buyer',
          deal.buyerName,
          'completed',
          `${deal.buyerName} confirmed delivery — ${formatPkr(deal.pricePkr)} released to ${deal.seller.handle}`
        ),
      ],
    };
  });
}

export function reportDispute(
  id: string,
  report: Omit<DisputeReport, 'reportedAt' | 'reportedBy'>
): Deal | null {
  return updateDeal(id, (deal) => {
    if (deal.status !== 'dispatched') {
      return deal;
    }
    const now = new Date().toISOString();

    return {
      ...deal,
      status: 'disputed',
      seller: {
        ...deal.seller,
        disputesCount: deal.seller.disputesCount + 1,
      },
      dispute: {
        ...report,
        reportedAt: now,
        reportedBy: deal.buyerName,
      },
      updatedAt: now,
      auditLog: [
        ...deal.auditLog,
        createAuditEntry(
          'buyer',
          deal.buyerName,
          'disputed',
          `${deal.buyerName} reported an issue ("${report.reason}") — payout frozen`
        ),
      ],
    };
  });
}

/**
 * Resets the pre-seeded demo-jacket deal back to its initial state.
 */
export function resetDemoDeal(): Deal {
  const deals = getDealsMap();
  const freshDemo = createDemoJacketDeal();
  deals[DEMO_DEAL_ID] = freshDemo;
  saveDealsMap(deals);
  return freshDemo;
}

