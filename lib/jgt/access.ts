import { createClient } from '../supabase/server';

export const JGT_LEVELS=['beginner','intermediate','advanced'] as const;
export type JGTLevel=typeof JGT_LEVELS[number];

export async function getJgtLearningAccess(level:JGTLevel) {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) return {supabase,user:null,allowed:false,accessType:'none' as const,endsAt:null as string|null};
  const {data:profile}=await supabase.from('profiles').select('membership_plan,membership_status').eq('id',user.id).maybeSingle();
  const plan=profile?.membership_plan;
  const paid=profile?.membership_status==='active'&&(plan==='complete'||plan==='lifetime'||plan===level);
  if(paid) return {supabase,user,allowed:true,accessType:'paid' as const,endsAt:null as string|null};
  const now=new Date().toISOString();
  const {data:trial}=await supabase.from('jgt_pilot_entitlements').select('ends_at,allowed_levels').eq('user_id',user.id).is('revoked_at',null).lte('starts_at',now).gt('ends_at',now).maybeSingle();
  const trialAllowed=Boolean(trial?.allowed_levels?.includes(level));
  return {supabase,user,allowed:trialAllowed,accessType:trialAllowed?'pilot' as const:'none' as const,endsAt:trialAllowed?trial!.ends_at:null};
}


export async function getAnyJgtLearningAccess() {
  for(const level of JGT_LEVELS) {
    const access=await getJgtLearningAccess(level);
    if(access.user&&access.allowed) return access;
    if(access.user&&access.accessType==='pilot') return access;
  }
  return getJgtLearningAccess('beginner');
}
