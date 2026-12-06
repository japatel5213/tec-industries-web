import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { SESSION_COOKIE, isAuthBypassed, verifySessionToken } from '@/lib/dashboard-session';

export const dynamic = 'force-dynamic';

const configured = (...keys: string[]) =>
  keys.every((k) => Boolean(process.env[k])) ? 'CONFIGURED' : 'NOT CONFIGURED';

export async function GET(request: NextRequest) {
  if (!isAuthBypassed() && !(await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value))) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  let processedLeadsCount = 0;
  const daemonLogs: string[] = [];

  const { count, error } = await supabase.from('leads').select('*', { count: 'exact', head: true });
  if (error) {
    daemonLogs.push(`Lead count unavailable: ${error.code ?? 'database error'}`);
  } else {
    processedLeadsCount = count ?? 0;
  }

  return NextResponse.json(
    {
      success: true,
      services: {
        zohoMailSync: { name: 'Zoho Mail (SMTP)', status: configured('ZOHO_SMTP_USER', 'ZOHO_SMTP_PASS'), pid: 'env' },
        nextServer: { name: 'WhatsApp Cloud API', status: configured('WHATSAPP_ACCESS_TOKEN', 'WHATSAPP_PHONE_NUMBER_ID'), pid: 'env' },
        sshTunnel: { name: 'Supabase Database', status: error ? 'ERROR' : 'CONNECTED', pid: 'leads table' },
      },
      processedLeadsCount,
      daemonLogs,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
