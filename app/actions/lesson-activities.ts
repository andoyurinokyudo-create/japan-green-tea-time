'use server';

import { revalidatePath } from 'next/cache';
import { getJgtLearningAccess } from '../../lib/jgt/access';

const levels=['beginner','intermediate','advanced'] as const;
type Level=typeof levels[number];

async function authorisedLearner(level:Level) {
  const access=await getJgtLearningAccess(level);
  if(!access.user||!access.allowed) return {error:'Please sign in with an account that has access to this learning level.',supabase:null,userId:null};
  return {error:null,supabase:access.supabase,userId:access.user.id};
}

export async function saveDayOneQuizAttempt(input:{level:string;answers:number[];score:number}) {
  if(!levels.includes(input.level as Level)||!Array.isArray(input.answers)||input.answers.length!==3||input.answers.some(n=>!Number.isInteger(n)||n<0||n>2)) return {ok:false,message:'Your answers could not be saved. Please try again.'};
  const answerKey:Record<Level,number[]>={beginner:[1,0,1],intermediate:[0,1,0],advanced:[1,0,2]};
  const score=input.answers.filter((answer,index)=>answer===answerKey[input.level as Level][index]).length;
  const auth=await authorisedLearner(input.level as Level);
  if(auth.error||!auth.supabase||!auth.userId) return {ok:false,message:auth.error||'Please sign in again.'};
  const {error}=await auth.supabase.from('jgt_activity_attempts').insert({
    user_id:auth.userId,theme_day:1,activity_key:'food-culture-quiz',learning_level:input.level,
    answer:{selected:input.answers},is_correct:score===3,score:(score/3)*100,
    feedback:{correct_count:score,total:3}
  });
  if(error) return {ok:false,message:'Your quiz result could not be saved yet. Please try again later.'};
  await auth.supabase.from('jgt_learning_events').insert({user_id:auth.userId,theme_day:1,event_type:'quiz_submitted',event_data:{learning_level:input.level,score_percent:(score/3)*100}});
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
