export const SESSION_COOKIE = 'tec-dashboard-session';
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

const encoder = new TextEncoder();

// The PIN is part of the key so changing DASHBOARD_PIN immediately invalidates every session.
function getSigningKeyMaterial(): string | null {
  const pin = process.env.DASHBOARD_PIN?.trim();
  if (!pin) return null;
  return `${process.env.DASHBOARD_SESSION_SECRET ?? ''}:${pin}`;
}

export function isDashboardConfigured(): boolean {
  return getSigningKeyMaterial() !== null;
}

function toBase64Url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = '';
  for (const b of arr) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmac(data: string, keyMaterial: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(keyMaterial),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return toBase64Url(await crypto.subtle.sign('HMAC', key, encoder.encode(data)));
}

export function timingSafeEqual(a: string, b: string): boolean {
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  let diff = aBytes.length ^ bBytes.length;
  const len = Math.max(aBytes.length, bBytes.length);
  for (let i = 0; i < len; i++) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
}

export async function verifyPin(candidate: unknown): Promise<boolean> {
  const pin = process.env.DASHBOARD_PIN?.trim();
  if (!pin || typeof candidate !== 'string') return false;
  // Compare digests so the comparison time does not depend on the PIN length.
  const [a, b] = await Promise.all([hmac(candidate.trim(), 'pin-check'), hmac(pin, 'pin-check')]);
  return timingSafeEqual(a, b);
}

export async function createSessionToken(): Promise<string | null> {
  const keyMaterial = getSigningKeyMaterial();
  if (!keyMaterial) return null;
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonce = toBase64Url(crypto.getRandomValues(new Uint8Array(16)));
  const payload = `${expires}.${nonce}`;
  return `${payload}.${await hmac(payload, keyMaterial)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const keyMaterial = getSigningKeyMaterial();
  if (!keyMaterial || !token) return false;

  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expires, nonce, signature] = parts;

  const expiresAt = Number(expires);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) return false;

  return timingSafeEqual(signature, await hmac(`${expires}.${nonce}`, keyMaterial));
}

// Local development keeps the dashboard open for fast iteration; every deployed
// environment (preview and production) requires a valid signed session.
export function isAuthBypassed(): boolean {
  return process.env.NODE_ENV !== 'production';
}
