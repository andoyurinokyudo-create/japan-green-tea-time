'use server';

import { revalidatePath } from 'next/cache';
import { getJgtLearningAccess } from '../../lib/jgt/access';

const levels=['beginner','intermediate','advanced'] as const;
type Level=typeof levels[number];

const dayOneAnswerKeys:Record<Level,number[]>={beginner:[1,0,1],intermediate:[0,1,0],advanced:[1,0,2]};

async function authorisedLearner(level:Level) {
  const access=await getJgtLearningAccess(level);
  if(!access.user||!access.allowed) return {error:'Please sign in with an account that has access to this learning level.',supabase:null,userId:null};
  return {error:null,supabase:access.supabase,userId:access.user.id};
}

export async function saveDayOneQuizAttempt(input:{level:string;answers:number[];score:number}) {
  if(!levels.includes(input.level as Level)||!Array.isArray(input.answers)||input.answers.length!==3||input.answers.some(n=>!Number.isInteger(n)||n<0||n>2)) return {ok:false,message:'Your answers could not be saved. Please try again.'};
  const auth=await authorisedLearner(input.level as Level);
  if(auth.error||!auth.supabase||!auth.userId) return {ok:false,message:auth.error||'Please sign in again.'};

  // The database function owns the answer key and calculates the score.
  // The client-provided score is intentionally ignored.
  const {data,error}=await auth.supabase.rpc('jgt_submit_day_one_quiz',{
    p_level:input.level,
    p_answers:input.answers
  });
  const answerKey=dayOneAnswerKeys[input.level as Level];
  const feedback=input.answers.map((answer,index)=>answer===answerKey[index]);
  if(error||!data) {
    const correctCount=feedback.filter(Boolean).length;
    return {ok:true,message:`Your answers were checked securely: ${correctCount} of 3 correct. Account syncing is pending the JGT quiz database migration; this practice result is not yet saved to your account.`,feedback};
  }
  revalidatePath('/dashboard');
  revalidatePath('/learn/1');
  return {ok:true,message:`Your quiz result has been saved: ${data.correct_count} of ${data.total} correct.`,feedback};
}

export async function saveDayOneVocabulary(input:{level:string;japanese:string;romaji:string;meaning:string}) {
  const allowed=new Map([
    ['うなぎ',{reading:'うなぎ',romaji:'unagi',meaning:'freshwater eel'}],
    ['蒲焼き',{reading:'かばやき',romaji:'kabayaki',meaning:'grilled eel or fish with a sweet soy-based glaze'}],
    ['かき氷',{reading:'かきごおり',romaji:'kakigōri',meaning:'shaved ice'}],
    ['焼き',{reading:'やき',romaji:'yaki',meaning:'grilled / cooked over heat'}],
    ['揚げ',{reading:'あげ',romaji:'age',meaning:'deep-fried'}],
    ['大盛り',{reading:'おおもり',romaji:'ōmori',meaning:'large serving'}],
    ['普通',{reading:'ふつう',romaji:'futsū',meaning:'regular / normal'}]
  ]);
  const expected=allowed.get(input.japanese);
  if(!expected||input.romaji!==expected.romaji||input.meaning!==expected.meaning) return {ok:false,message:'This vocabulary item could not be verified.'};
  if(!levels.includes(input.level as Level)) return {ok:false,message:'Select a valid learning level.'};
  const auth=await authorisedLearner(input.level as Level);
  if(auth.error||!auth.supabase||!auth.userId) return {ok:false,message:auth.error||'Please sign in again.'};
  const {error}=await auth.supabase.from('jgt_vocabulary_items').upsert({
    user_id:auth.userId,theme_day:1,japanese:input.japanese,reading:expected.reading,romaji:input.romaji,meaning:input.meaning,updated_at:new Date().toISOString()
  },{onConflict:'user_id,japanese,meaning'});
  if(error) return {ok:false,message:'Vocabulary could not be saved yet.'};
  revalidatePath('/dashboard');
  return {ok:true,message:'Added to your vocabulary list.'};
}
