import { calculateProtectionFee, Deal, formatPkr } from './types';

export const DEMO_DEAL_ID = 'demo-jacket';

/**
 * Self-contained SVG data URI for the pre-seeded Vintage Denim Jacket so the
 * demo works reliably offline and without external image dependencies.
 */
const DEMO_JACKET_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg)"/>
      <g transform="translate(200, 90)" fill="none" stroke="#1E3A5F" stroke-width="6" stroke-linejoin="round">
        <path d="M60 30 L100 10 L140 10 L180 30 L230 85 L195 120 L175 95 L175 260 L65 260 L65 95 L45 120 L10 85 Z" fill="#3B6998"/>
        <path d="M100 10 L120 55 L140 10" fill="#27496D"/>
        <line x1="120" y1="55" x2="120" y2="260" stroke="#1E3A5F" stroke-width="4"/>
        <rect x="78" y="105" width="30" height="32" rx="3" fill="#2F557F" stroke="#1E3A5F" stroke-width="3"/>
        <rect x="132" y="105" width="30" height="32" rx="3" fill="#2F557F" stroke="#1E3A5F" stroke-width="3"/>
      </g>
      <text x="320" y="420" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="600" fill="#334155">Vintage Denim Jacket</text>
    </svg>`
  );

export function createDemoJacketDeal(): Deal {
  const now = new Date().toISOString();
  const pricePkr = 4500;
  const protectionFeePkr = calculateProtectionFee(pricePkr);

  return {
    id: DEMO_DEAL_ID,
    title: 'Vintage Denim Jacket',
    pricePkr,
    protectionFeePkr,
    totalLockedPkr: pricePkr + protectionFeePkr,
    deliveryWindow: '3 days',
    imageUrl: DEMO_JACKET_IMAGE,
    status: 'awaiting_payment',
    seller: {
      handle: '@sara.finds.khi',
      displayName: 'Sara Finds',
      completedDeals: 14,
      disputesCount: 0,
    },
    buyerName: 'Ali',
    auditLog: [
      {
        id: 'audit-demo-created',
        timestamp: now,
        actor: 'seller',
        actorName: 'Sara Finds (@sara.finds.khi)',
        action: 'created',
        message: `Created protected deal link for ${formatPkr(pricePkr)}`,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
}

