import { NextRequest, NextResponse } from 'next/server';
import {
  findLicenseByExternalOrderId,
  getCreemProductId,
  insertCreemLicenseRecord,
  verifyCreemWebhookSignature,
} from '@/lib/creem';
import { sendLicenseDeliveryEmail } from '@/lib/email';
import { generateGretaLicenseKey } from '@/lib/licenseKeygen';

interface CreemCheckoutObject {
  id?: string;
  product_id?: string;
  product?: { id?: string; name?: string };
  order?: { id?: string; amount?: number; currency?: string };
  customer?: { email?: string; name?: string };
  metadata?: { plan?: string; max_seats?: number | string; locale?: string };
}

interface CreemWebhookPayload {
  id?: string;
  eventType?: string;
  object?: CreemCheckoutObject;
}

function resolveMaxSeats(obj: CreemCheckoutObject): { plan: 'pro' | 'studio'; maxSeats: number } {
  const studioProductId = getCreemProductId('studio');
  const productId = obj.product_id || obj.product?.id || '';
  const metaPlan = obj.metadata?.plan?.toLowerCase();

  if (metaPlan === 'studio' || (studioProductId && productId === studioProductId)) {
    return { plan: 'studio', maxSeats: 5 };
  }
  return { plan: 'pro', maxSeats: 2 };
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get('creem-signature');

  if (!verifyCreemWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let payload: CreemWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as CreemWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  if (payload.eventType !== 'checkout.completed') {
    return NextResponse.json({ received: true, ignored: payload.eventType });
  }

  const checkout = payload.object;
  if (!checkout) {
    return NextResponse.json({ error: 'Missing checkout object' }, { status: 400 });
  }

  const externalOrderId = checkout.id || checkout.order?.id || payload.id || '';
  const customerEmail = checkout.customer?.email?.trim().toLowerCase();

  if (!externalOrderId || !customerEmail) {
    return NextResponse.json(
      { error: 'Missing external order ID or customer email' },
      { status: 400 }
    );
  }

  // Idempotency guard: avoid issuing duplicate keys on Creem webhook retries
  const existing = await findLicenseByExternalOrderId(externalOrderId);
  if (existing) {
    return NextResponse.json({
      received: true,
      idempotent: true,
      license_key: existing.license_key,
    });
  }

  const { plan, maxSeats } = resolveMaxSeats(checkout);
  const locale: 'es' | 'en' =
    checkout.metadata?.locale?.toLowerCase() === 'es' ? 'es' : 'en';
  const licenseKey = generateGretaLicenseKey();
  const customerName = checkout.customer?.name?.trim() || null;

  try {
    await insertCreemLicenseRecord({
      licenseKey,
      customerEmail,
      customerName,
      externalOrderId,
      maxSeats,
      notes: `Creem ${plan.toUpperCase()} (${externalOrderId})`,
    });

    const emailResult = await sendLicenseDeliveryEmail({
      toEmail: customerEmail,
      customerName,
      licenseKey,
      plan,
      maxSeats,
      locale,
    });

    return NextResponse.json({
      received: true,
      license_key: licenseKey,
      plan,
      max_seats: maxSeats,
      email_sent: emailResult.sent,
    });
  } catch (err) {
    console.error('Creem webhook license provisioning error:', err);
    return NextResponse.json(
      { error: 'Failed to provision license key' },
      { status: 500 }
    );
  }
}
