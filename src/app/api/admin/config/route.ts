import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, isAuthBypassed, verifySessionToken } from '@/lib/dashboard-session';

export const dynamic = 'force-dynamic';

const KEYS = [
  'WHATSAPP_ACCESS_TOKEN',
  'WHATSAPP_PHONE_NUMBER_ID',
  'WHATSAPP_WABA_ID',
  'ZOHO_CLIENT_ID',
  'ZOHO_CLIENT_SECRET',
  'ZOHO_REFRESH_TOKEN',
  'RAJESH_PHONE_NUMBER',
] as const;

function mask(value: string | undefined): string {
  if (!value) return '';
  return value.length <= 4 ? '••••' : `••••••••${value.slice(-4)}`;
}

// Read-only, masked view. Secrets are managed in Vercel → Project → Settings →
// Environment Variables; this endpoint never writes them.
export async function GET(request: NextRequest) {
  if (!isAuthBypassed() && !(await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const config = Object.fromEntries(KEYS.map((k) => [k, mask(process.env[k])]));
  return NextResponse.json({ success: true, config }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: 'Configuration is read-only. Update secrets in Vercel Project Settings → Environment Variables.',
    },
    { status: 405, headers: { Allow: 'GET' } }
  );
}
