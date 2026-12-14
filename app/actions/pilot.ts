'use server';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { redirect } from 'next/navigation';

const emailPattern=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export async function submitPilotApplication(formData:FormData) {
  if(process.env.JGT_PILOT_APPLICATIONS_OPEN!=='true') redirect('/pilot/apply?error=Applications%20are%20not%20open%20yet.');
  const name=String(formData.get('name')||'').trim();
  const email=String(formData.get('email')||'').trim().toLowerCase();
  const level=String(formData.get('level')||'');
  const interest=String(formData.get('interest')||'').trim();
  const privacyAck=formData.get('privacy_ack')==='yes';
  const updatesOptIn=formData.get('updates_opt_in')==='yes';
  const honeypot=String(formData.get('website')||'').trim();

  if(honeypot) redirect('/pilot/apply?sent=1');
  if(name.length<2||name.length>100||!emailPattern.test(email)||email.length>254||!['beginner','intermediate','advanced','unsure'].includes(level)||interest.length<10||interest.length>1200||!privacyAck) {
    redirect('/pilot/apply?error=Please%20check%20your%20details%20and%20privacy%20confirmation.');
  }

  // Never expose this key to the browser. Direct anon/authenticated INSERT
  // privileges are revoked by migration 006; only this server action can write.
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!serviceRoleKey) redirect('/pilot/apply?error=Applications%20are%20temporarily%20unavailable.');
  const supabase=createSupabaseClient(url,serviceRoleKey,{
    auth:{autoRefreshToken:false,persistSession:false}
  });
  const {error}=await supabase.from('jgt_pilot_applications').insert({
    name,email,level,interest,privacy_acknowledged_at:new Date().toISOString(),updates_opt_in:updatesOptIn
  });
  if(error) {
    if(error.code==='23505') redirect('/pilot/apply?error=An%20application%20has%20already%20been%20submitted%20for%20this%20email.%20Please%20contact%20JGT%20if%20you%20need%20to%20update%20it.');
    redirect('/pilot/apply?error=Applications%20are%20not%20available%20yet.%20Please%20try%20again%20later.');
  }
  redirect('/pilot/apply?sent=1');
}
