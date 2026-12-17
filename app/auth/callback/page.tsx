'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '../../../lib/supabase/client';

export default function AuthCallback() {
  const router = useRouter();
  const [message,setMessage] = useState('Confirming your JGT account…');
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setMessage('Account connection is not configured for this Preview.'); return; }
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const requestedNext = params.get('next');
    const next = requestedNext === '/reset-password' ? '/reset-password' : requestedNext === '/founding-100' ? '/founding-100' : '/your-jgt-space';
    if (!code) { setMessage('No confirmation code was found. Please return to sign in.'); return; }
    void supabase.auth.exchangeCodeForSession(code).then(({error}) => {
      if (error) setMessage(error.message);
      else { setMessage('Your account is ready. Welcome to JGT!'); router.replace(next); }
    });
  },[router]);
  return <main className="shell"><section className="pagehead"><div className="eyebrow">Your Japan Green Tea Time</div><h1>One moment.</h1><p>{message}</p></section></main>;
}
