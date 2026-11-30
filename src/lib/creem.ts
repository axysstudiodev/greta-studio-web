import crypto from 'node:crypto';

export const EARLY_BIRD_LIMIT = 100;
export const DEFAULT_DISCOUNT_CODE = 'GRETAOPENING';

export const LIVE_CHECKOUT_URLS = {
  pro: 'https://www.creem.io/payment/prod_6RMKsgnUjF4z0PXeTHK11P',
  studio: 'https://www.creem.io/payment/prod_4JmvJQnPjZ6EnW8YMEKKHv',
} as const;

export const LIVE_PRODUCT_IDS = {
  pro: 'prod_6RMKsgnUjF4z0PXeTHK11P',
  studio: 'prod_4JmvJQnPjZ6EnW8YMEKKHv',
} as const;

export function getCreemApiBaseUrl(): string {
  const apiKey = process.env.CREEM_API_KEY || '';
  if (apiKey.startsWith('creem_test_') || process.env.CREEM_TEST_MODE === 'true') {
    return 'https://test-api.creem.io/v1';
  }
  return 'https://api.creem.io/v1';
}

export function getCreemProductId(plan: 'pro' | 'studio'): string {
  if (plan === 'studio') {
    return process.env.CREEM_STUDIO_PRODUCT_ID || LIVE_PRODUCT_IDS.studio;
  }
  return process.env.CREEM_PRO_PRODUCT_ID || LIVE_PRODUCT_IDS.pro;
}

export function getCreemFallbackUrl(plan: 'pro' | 'studio'): string {
  if (plan === 'studio') {
    return process.env.NEXT_PUBLIC_CREEM_STUDIO_CHECKOUT_URL || LIVE_CHECKOUT_URLS.studio;
  }
  return process.env.NEXT_PUBLIC_CREEM_PRO_CHECKOUT_URL || LIVE_CHECKOUT_URLS.pro;
}

/**
 * Verifies Creem's `creem-signature` HMAC-SHA256 header in constant time.
 */
export function verifyCreemWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret = process.env.CREEM_WEBHOOK_SECRET || ''
): boolean {
  const cleanSecret = webhookSecret.trim();
  if (!signatureHeader || !cleanSecret) return false;
  const computed = crypto
    .createHmac('sha256', cleanSecret)
    .update(rawBody, 'utf8')
    .digest('hex');

  const normalizedHeader = signatureHeader.trim().replace(/^sha256=/i, '').toLowerCase();
  const sigBuf = Buffer.from(normalizedHeader, 'utf8');
  const expectedBuf = Buffer.from(computed.toLowerCase(), 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

function getSupabaseAdminConfig(): { url: string; serviceRoleKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!url || !serviceRoleKey) return null;
  return { url: url.replace(/\/$/, ''), serviceRoleKey };
}

export interface EarlyBirdStatus {
  isEarlyBirdActive: boolean;
  proSalesCount: number;
  remainingSpots: number;
  limit: number;
}

/**
 * Queries Supabase `public.license_keys` to count paid Pro (2-seat) Creem orders
 * and determine whether the first-100 launch discount (`GRETAOPENING`) is still active.
 */
export async function fetchEarlyBirdStatus(): Promise<EarlyBirdStatus> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) {
    return {
      isEarlyBirdActive: true,
      proSalesCount: 0,
      remainingSpots: EARLY_BIRD_LIMIT,
      limit: EARLY_BIRD_LIMIT,
    };
  }

  try {
    const endpoint =
      `${cfg.url}/rest/v1/license_keys` +
      `?select=id&payment_source=eq.creem&max_seats=eq.2&is_active=eq.true`;
    const res = await fetch(endpoint, {
      method: 'HEAD',
      headers: {
        apikey: cfg.serviceRoleKey,
        Authorization: `Bearer ${cfg.serviceRoleKey}`,
        Prefer: 'count=exact',
      },
      next: { revalidate: 60 },
    });

    const contentRange = res.headers.get('content-range');
    // Format: "0-0/12" or "*/0"
    const totalStr = contentRange?.split('/')[1];
    const parsedCount = totalStr ? Number.parseInt(totalStr, 10) : 0;
    const proSalesCount = Number.isFinite(parsedCount) && parsedCount >= 0 ? parsedCount : 0;
    const remainingSpots = Math.max(0, EARLY_BIRD_LIMIT - proSalesCount);

    return {
      isEarlyBirdActive: proSalesCount < EARLY_BIRD_LIMIT,
      proSalesCount,
      remainingSpots,
      limit: EARLY_BIRD_LIMIT,
    };
  } catch {
    return {
      isEarlyBirdActive: true,
      proSalesCount: 0,
      remainingSpots: EARLY_BIRD_LIMIT,
      limit: EARLY_BIRD_LIMIT,
    };
  }
}

export interface StoredLicenseRecord {
  license_key: string;
  max_seats: number;
  plan_tier?: string;
}

export async function findLicenseByExternalOrderId(
  externalOrderId: string
): Promise<StoredLicenseRecord | null> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg || !externalOrderId) return null;

  try {
    const endpoint =
      `${cfg.url}/rest/v1/license_keys` +
      `?select=license_key,max_seats&external_order_id=eq.${encodeURIComponent(externalOrderId)}&limit=1`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: cfg.serviceRoleKey,
        Authorization: `Bearer ${cfg.serviceRoleKey}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) return null;
    const rows = (await res.json()) as StoredLicenseRecord[];
    return rows?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function insertCreemLicenseRecord(params: {
  licenseKey: string;
  customerEmail: string;
  customerName: string | null;
  externalOrderId: string;
  maxSeats: number;
  notes: string;
}): Promise<boolean> {
  const cfg = getSupabaseAdminConfig();
  if (!cfg) {
    throw new Error('Missing Supabase admin credentials (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).');
  }

  const endpoint = `${cfg.url}/rest/v1/license_keys`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: cfg.serviceRoleKey,
      Authorization: `Bearer ${cfg.serviceRoleKey}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      license_key: params.licenseKey,
      customer_email: params.customerEmail,
      customer_name: params.customerName,
      payment_source: 'creem',
      external_order_id: params.externalOrderId,
      max_seats: params.maxSeats,
      is_active: true,
      notes: params.notes,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Supabase insert failed (${res.status}): ${detail}`);
  }

  return true;
}
