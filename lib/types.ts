export type DealStatus =
  | 'awaiting_payment'
  | 'payment_locked'
  | 'dispatched'
  | 'completed'
  | 'disputed';

export type UserRole = 'buyer' | 'seller';

export type CourierName = 'TCS' | 'PostEx' | 'Trax' | 'Leopards' | (string & {});

export type AuditEventType =
  | 'created'
  | 'payment_locked'
  | 'dispatched'
  | 'completed'
  | 'disputed'
  | 'reset';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: UserRole | 'system';
  actorName: string;
  action: AuditEventType;
  message: string;
}

export interface SellerProfile {
  handle: string;
  displayName: string;
  completedDeals: number;
  disputesCount: number;
}

export interface DispatchProof {
  courier: CourierName;
  trackingNumber: string;
  receiptImageUrl: string;
  dispatchedAt: string;
  notes?: string;
}

export interface DisputeReport {
  reason: string;
  evidenceImageUrl?: string;
  reportedAt: string;
  reportedBy: string;
}

export interface Deal {
  id: string;
  title: string;
  pricePkr: number;
  protectionFeePkr: number;
  totalLockedPkr: number;
  deliveryWindow: string;
  imageUrl: string;
  status: DealStatus;
  seller: SellerProfile;
  buyerName: string;
  dispatchProof?: DispatchProof;
  dispute?: DisputeReport;
  auditLog: AuditLogEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateDealInput {
  title: string;
  pricePkr: number;
  deliveryWindow: string;
  sellerHandle: string;
  sellerDisplayName?: string;
  imageUrl: string;
  buyerName?: string;
}

export const PROTECTION_FEE_RATE = 0.02;

export function calculateProtectionFee(pricePkr: number): number {
  if (!Number.isFinite(pricePkr) || pricePkr <= 0) {
    return 0;
  }
  return Math.round(pricePkr * PROTECTION_FEE_RATE);
}

export function formatPkr(amount: number): string {
  return `Rs ${Math.round(amount).toLocaleString('en-PK')}`;
}

