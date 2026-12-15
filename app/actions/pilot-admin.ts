'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';

async function adminClient() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user||user.app_metadata?.role!=='jgt_admin') redirect('/login?message=Administrator%20access%20is%20required.');
  return supabase;
}

export async function assignPilotPlace(formData:FormData) {
  const applicationId=String(formData.get('application_id')||'');
  const wave=Number(formData.get('wave'));
  if(!/^[0-9a-f-]{36}$/i.test(applicationId)||![1,2,3].includes(wave)) redirect('/pilot/admin?error=Please%20select%20a%20valid%20application%20and%20wave.');
  const supabase=await adminClient();

  // A single database transaction validates the applicant, serialises wave
  // capacity checks, creates the entitlement and marks the application invited.
  const {error}=await supabase.rpc('jgt_allocate_pilot_place',{
    p_application_id:applicationId,
    p_wave:wave
  });
  if(error) {
    const message=error.message||'';
    if(message.includes('create and confirm')) redirect('/pilot/admin?error=The%20applicant%20must%20create%20and%20confirm%20a%20JGT%20account%20first.');
    if(message.includes('place limit')) redirect('/pilot/admin?error=This%20invitation%20wave%20has%20reached%20its%20place%20limit.');
    if(message.includes('already been processed')) redirect('/pilot/admin?error=This%20application%20has%20already%20been%20processed.');
    if(message.includes('active pilot entitlement')) redirect('/pilot/admin?error=This%20learner%20already%20has%20active%20pilot%20access.');
    redirect('/pilot/admin?error=Pilot%20access%20could%20not%20be%20assigned.%20Please%20check%20the%20application%20and%20try%20again.');
  }

  revalidatePath('/pilot/admin');
  revalidatePath('/dashboard');
  redirect('/pilot/admin?assigned=1');
}

export async function revokePilotPlace(formData:FormData) {
  const entitlementId=String(formData.get('entitlement_id')||'');
  if(!/^[0-9a-f-]{36}$/i.test(entitlementId)) redirect('/pilot/admin?error=Invalid%20pilot%20entitlement.');
  const supabase=await adminClient();
  const {error}=await supabase.from('jgt_pilot_entitlements').update({revoked_at:new Date().toISOString()}).eq('id',entitlementId);
  if(error) redirect('/pilot/admin?error=Access%20could%20not%20be%20revoked.');
  revalidatePath('/pilot/admin');
  redirect('/pilot/admin?revoked=1');
}

export async function deletePilotApplication(formData:FormData) {
  const applicationId=String(formData.get('application_id')||'');
  if(!/^[0-9a-f-]{36}$/i.test(applicationId)) redirect('/pilot/admin?error=Invalid%20application%20record.');
  const supabase=await adminClient();
  const {data:entitlements,error:lookupError}=await supabase.from('jgt_pilot_entitlements').select('id').eq('application_id',applicationId).is('revoked_at',null);
  if(lookupError) redirect('/pilot/admin?error=Linked%20pilot%20access%20could%20not%20be%20checked.%20The%20application%20was%20not%20deleted.');
  if(entitlements?.length) {
    const {error:revokeError}=await supabase.from('jgt_pilot_entitlements').update({revoked_at:new Date().toISOString()}).eq('application_id',applicationId).is('revoked_at',null);
    if(revokeError) redirect('/pilot/admin?error=Linked%20pilot%20access%20could%20not%20be%20revoked.%20The%20application%20was%20not%20deleted.');
  }
  const {error}=await supabase.from('jgt_pilot_applications').delete().eq('id',applicationId);
  if(error) redirect('/pilot/admin?error=Application%20record%20could%20not%20be%20deleted.');
  revalidatePath('/pilot/admin');
  redirect('/pilot/admin?deleted=1');
}
