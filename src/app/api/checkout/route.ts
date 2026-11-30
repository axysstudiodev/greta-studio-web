import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_DISCOUNT_CODE,
  fetchEarlyBirdStatus,
  getCreemApiBaseUrl,
  getCreemFallbackUrl,
  getCreemProductId,
} from '@/lib/creem';

interface CreemCheckoutResponse {
  checkout_url?: string;
}

async function createCreemSession(params: {
  apiKey: string;
  productId: string;
  plan: 'pro' | 'studio';
  locale: 'es' | 'en';
  successUrl: string;
  discountCode?: string;
}): Promise<string | null> {
  const baseUrl = getCreemApiBaseUrl();
  const body: Record<string, unknown> = {
    product_id: params.productId,
    success_url: params.successUrl,
    metadata: {
      plan: params.plan,
      max_seats: params.plan === 'studio' ? 5 : 2,
      locale: params.locale,
    },
  };
  if (params.discountCode) {
    body.discount_code = params.discountCode;
  }

  const res = await fetch(`${baseUrl}/checkouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': params.apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as CreemCheckoutResponse;
  return data.checkout_url ?? null;
}

export async function GET(request: NextRequest) {
  const planParam = request.nextUrl.searchParams.get('plan')?.toLowerCase();
  const plan: 'pro' | 'studio' = planParam === 'studio' ? 'studio' : 'pro';
  const localeParam = request.nextUrl.searchParams.get('locale')?.toLowerCase();
  const locale: 'es' | 'en' = localeParam === 'es' ? 'es' : 'en';

  const apiKey = process.env.CREEM_API_KEY || '';
  const fallbackUrl = getCreemFallbackUrl(plan);

  if (!apiKey) {
    return NextResponse.redirect(fallbackUrl);
  }

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    request.nextUrl.origin ||
    'https://gretastudio.app';
  const successUrl = `${origin}/success`;
  const productId = getCreemProductId(plan);

  try {
    let discountCode: string | undefined;
    if (plan === 'pro') {
      const earlyBird = await fetchEarlyBirdStatus();
      if (earlyBird.isEarlyBirdActive) {
        discountCode = process.env.CREEM_PRO_DISCOUNT_CODE || DEFAULT_DISCOUNT_CODE;
      }
    }

    let checkoutUrl = await createCreemSession({
      apiKey,
      productId,
      plan,
      locale,
      successUrl,
      discountCode,
    });

    // If discount code reached Creem's 100-use cap or failed, retry cleanly at regular price
    if (!checkoutUrl && discountCode) {
      checkoutUrl = await createCreemSession({
        apiKey,
        productId,
        plan,
        locale,
        successUrl,
      });
    }

    if (checkoutUrl) {
      return NextResponse.redirect(checkoutUrl);
    }
  } catch {
    // Fall back to direct Creem payment link if API call fails
  }

  return NextResponse.redirect(fallbackUrl);
}
