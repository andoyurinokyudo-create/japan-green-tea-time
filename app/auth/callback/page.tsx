'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '../../../lib/supabase/client';

export default function AuthCallback() {
  const router = useRouter();
  const [message,setMessage] = useState('Confirming your JGT account…');
  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setMessage('Account connection is not configured for this Preview.'); return; }
    const code = new URLSearchParams(window.location.search).get('code');
    if (!code) { setMessage('No confirmation code was found. Please return to sign in.'); return; }
    void supabase.auth.exchangeCodeForSession(code).then(({error}) => {
      if (error) setMessage(error.message);
      else { setMessage('Your account is ready. Welcome to JGT!'); router.replace('/your-jgt-space'); }
    });
  },[router]);
  return <main className="shell"><section className="pagehead"><div className="eyebrow">Your Japan Green Tea Time</div><h1>One moment.</h1><p>{message}</p></section></main>;
}
