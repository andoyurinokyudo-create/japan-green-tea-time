import { NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const requestedNext = searchParams.get('next') ?? '/dashboard';
  const allowedNext = ['/dashboard', '/reset-password'];
  const next = allowedNext.includes(requestedNext) ? requestedNext : '/dashboard';
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  return NextResponse.redirect(new URL('/login?error=The%20confirmation%20link%20could%20not%20be%20verified.%20Please%20request%20a%20new%20one.', origin));
}
