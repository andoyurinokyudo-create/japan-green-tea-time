'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '../../lib/supabase/server';

const levels=['beginner','intermediate','advanced'] as const;
type Level=typeof levels[number];

async function authorisedLearner(level:Level) {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) return {error:'Please sign in to save your learning.',supabase:null,userId:null};
  const {data:profile}=await supabase.from('profiles').select('membership_plan,membership_status').eq('id',user.id).maybeSingle();
  const plan=profile?.membership_plan;
  const allowed=profile?.membership_status==='active'&&(plan==='complete'||plan==='lifetime'||plan===level);
  if(!allowed) return {error:'This learning level is not included in your active membership.',supabase:null,userId:null};
  return {error:null,supabase,userId:user.id};
}

export async function saveDayOneQuizAttempt(input:{level:string;answers:number[];score:number}) {
  if(!levels.includes(input.level as Level)||!Array.isArray(input.answers)||input.answers.length!==3||input.answers.some(n=>!Number.isInteger(n)||n<0||n>2)||!Number.isInteger(input.score)||input.score<0||input.score>3) return {ok:false,message:'Your answers could not be saved. Please try again.'};
  const auth=await authorisedLearner(input.level as Level);
  if(auth.error||!auth.supabase||!auth.userId) return {ok:false,message:auth.error||'Please sign in again.'};
  const {error}=await auth.supabase.from('jgt_activity_attempts').insert({
    user_id:auth.userId,theme_day:1,activity_key:'food-culture-quiz',learning_level:input.level,
    answer:{selected:input.answers},is_correct:input.score===3,score:(input.score/3)*100,
    feedback:{correct_count:input.score,total:3}
  });
  if(error) return {ok:false,message:'Your quiz result could not be saved yet. Please try again later.'};
  revalidatePath('/dashboard');
  revalidatePath('/learn/1');
  return {ok:true,message:'Your quiz result has been saved to your JGT learning record.'};
}

export async function saveDayOneVocabulary(input:{level:string;japanese:string;romaji:string;meaning:string}) {
  const allowed=new Map([
    ['うなぎ',['unagi','freshwater eel']],['蒲焼き',['kabayaki','grilled eel or fish with a sweet soy-based glaze']],
    ['かき氷',['kakigōri','shaved ice']],['焼き',['yaki','grilled / cooked over heat']],
    ['揚げ',['age','deep-fried']],['大盛り',['ōmori','large serving']],['普通',['futsū','regular / normal']]
  ]);
  const expected=allowed.get(input.japanese);
  if(!expected||input.romaji!==expected[0]||input.meaning!==expected[1]) return {ok:false,message:'This vocabulary item could not be verified.'};
  if(!levels.includes(input.level as Level)) return {ok:false,message:'Select a valid learning level.'};
  const auth=await authorisedLearner(input.level as Level);
  if(auth.error||!auth.supabase||!auth.userId) return {ok:false,message:auth.error||'Please sign in again.'};
  const {error}=await auth.supabase.from('jgt_vocabulary_items').upsert({
    user_id:auth.userId,theme_day:1,japanese:input.japanese,romaji:input.romaji,meaning:input.meaning
  },{onConflict:'user_id,japanese,meaning'});
  if(error) return {ok:false,message:'Vocabulary could not be saved yet.'};
  revalidatePath('/dashboard');
  return {ok:true,message:'Added to your vocabulary list.'};
}
