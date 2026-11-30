import { NextRequest, NextResponse } from 'next/server';
import { findLicenseByExternalOrderId } from '@/lib/creem';

export async function GET(request: NextRequest) {
  const checkoutId = request.nextUrl.searchParams.get('checkout_id')?.trim();
  if (!checkoutId || checkoutId.length > 128) {
    return NextResponse.json({ found: false }, { status: 400 });
  }

  const record = await findLicenseByExternalOrderId(checkoutId);
  if (!record) {
    return NextResponse.json({ found: false });
  }

  return NextResponse.json({
    found: true,
    licenseKey: record.license_key,
    maxSeats: record.max_seats,
  });
}
