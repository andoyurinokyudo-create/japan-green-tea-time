'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '../../lib/supabase/client';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password,setPassword] = useState('');
  const [confirm,setConfirm] = useState('');
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 8) { setMessage('Choose a password with at least 8 characters.'); return; }
    if (password !== confirm) { setMessage('The passwords do not match.'); return; }
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setMessage('Account connection is not configured for this Preview.'); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setMessage(error.message);
    else { setMessage('Your password has been updated. You can now return to your JGT Space.'); setTimeout(()=>router.replace('/your-jgt-space'),1200); }
    setBusy(false);
  }

  return <main className="shell"><section className="pagehead"><div className="eyebrow">Your Japan Green Tea Time</div><h1>Choose a new password.</h1><p>Use at least 8 characters. Enter it twice to confirm.</p></section><section className="member-panel"><form className="member-form" onSubmit={submit}><label>New password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={8} autoComplete="new-password" required /></label><label>Confirm new password<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength={8} autoComplete="new-password" required /></label><button className="button" disabled={busy}>{busy?'Updating…':'Update password'}</button></form>{message&&<p className="member-message" role="status">{message}</p>}</section></main>;
}
