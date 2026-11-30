import { NextResponse } from 'next/server';
import { fetchEarlyBirdStatus } from '@/lib/creem';

export const revalidate = 60;

export async function GET() {
  const status = await fetchEarlyBirdStatus();
  return NextResponse.json({
    ...status,
    proPriceUsd: status.isEarlyBirdActive ? 29 : 39,
    proOriginalPriceUsd: 39,
    studioPriceUsd: 69,
  });
}
