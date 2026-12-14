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
  const {data:application,error:appError}=await supabase.from('jgt_pilot_applications').select('id,email,status').eq('id',applicationId).maybeSingle();
  if(appError||!application) redirect('/pilot/admin?error=Application%20not%20found.');
  if(application.status!=='applied') redirect('/pilot/admin?error=This%20application%20has%20already%20been%20processed.');
  const {data:profile,error:profileError}=await supabase.from('profiles').select('id').ilike('email',application.email).maybeSingle();
  if(profileError||!profile) redirect('/pilot/admin?error=The%20applicant%20must%20create%20and%20confirm%20a%20JGT%20account%20before%20access%20can%20be%20assigned.');
  const waveCapacity=wave===1?20:wave===2?30:50;
  const {data:wavePlaces,error:waveError}=await supabase.from('jgt_pilot_entitlements').select('id').eq('cohort_wave',wave).is('revoked_at',null).gt('ends_at',new Date().toISOString());
  if(waveError) redirect('/pilot/admin?error=Wave%20capacity%20could%20not%20be%20checked.');
  if((wavePlaces||[]).length>=waveCapacity) redirect('/pilot/admin?error=This%20invitation%20wave%20has%20reached%20its%20place%20limit.');
  const starts=new Date();
  const ends=new Date(starts.getTime()+30*24*60*60*1000);
  const {error:grantError}=await supabase.from('jgt_pilot_entitlements').upsert({
    user_id:profile.id,application_id:application.id,cohort_wave:wave,
    allowed_levels:['beginner','intermediate','advanced'],
    starts_at:starts.toISOString(),ends_at:ends.toISOString(),revoked_at:null
  },{onConflict:'user_id'});
  if(grantError) redirect('/pilot/admin?error=The%20pilot%20entitlement%20could%20not%20be%20assigned.');
  await supabase.from('jgt_pilot_applications').update({status:'invited',reviewed_at:new Date().toISOString()}).eq('id',application.id);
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
  const {data:entitlements}=await supabase.from('jgt_pilot_entitlements').select('id').eq('application_id',applicationId).is('revoked_at',null);
  if(entitlements?.length) await supabase.from('jgt_pilot_entitlements').update({revoked_at:new Date().toISOString()}).eq('application_id',applicationId).is('revoked_at',null);
  const {error}=await supabase.from('jgt_pilot_applications').delete().eq('id',applicationId);
  if(error) redirect('/pilot/admin?error=Application%20record%20could%20not%20be%20deleted.');
  revalidatePath('/pilot/admin');
  redirect('/pilot/admin?deleted=1');
}
