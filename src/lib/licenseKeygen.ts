import crypto from 'node:crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomSegment(length = 4): string {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return out;
}

function computeSegmentChecksum(
  segA: string,
  segB: string,
  secret: string
): string {
  return crypto
    .createHmac('sha256', Buffer.from(secret, 'utf8'))
    .update(`${segA}-${segB}`, 'utf8')
    .digest('hex')
    .slice(0, 4)
    .toUpperCase();
}

/**
 * Generates a Greta Studio license key (`GRETA-XXXX-XXXX-CCCC`) whose checksum
 * matches the native Rust core verifier in `license_crypto.rs`.
 */
export function generateGretaLicenseKey(
  secret = process.env.GRETA_KEYGEN_SECRET || ''
): string {
  if (!secret.trim()) {
    throw new Error('Missing GRETA_KEYGEN_SECRET environment variable.');
  }
  const segA = randomSegment(4);
  const segB = randomSegment(4);
  const segC = computeSegmentChecksum(segA, segB, secret.trim());
  return `GRETA-${segA}-${segB}-${segC}`;
}
