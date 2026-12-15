'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAnyJgtLearningAccess, getJgtLearningAccess, type JGTLevel } from '../../lib/jgt/access';
import { getThemeLesson } from '../../data/interactive-lessons';

const intervals=[10,1440,4320,10080,20160,43200];

export async function saveThemeVocabulary(formData:FormData) {
  const day=Number(formData.get('theme_day'));
  const level=String(formData.get('learning_level')||'');
  const japanese=String(formData.get('japanese')||'');
  if(!Number.isInteger(day)||day<2||day>28||!['beginner','intermediate','advanced'].includes(level)||!japanese) {
    redirect('/learn?error=That%20vocabulary%20item%20could%20not%20be%20saved.');
  }
  const access=await getJgtLearningAccess(level as JGTLevel);
  if(!access.user) redirect('/login?message=Sign%20in%20to%20save%20lesson%20vocabulary.');
  if(!access.allowed) redirect('/membership?message=This%20learning%20level%20is%20not%20included%20in%20your%20access.');
  const word=getThemeLesson(day)?.vocabulary.find(item=>item.jp===japanese);
  if(!word) redirect('/learn/'+day+'?level='+level+'&error=That%20vocabulary%20item%20could%20not%20be%20verified.');
  const {error}=await access.supabase.from('jgt_vocabulary_items').upsert({
    user_id:access.user.id,theme_day:day,japanese:word.jp,reading:word.reading,
    romaji:word.romaji,meaning:word.meaning,updated_at:new Date().toISOString()
  },{onConflict:'user_id,japanese,meaning'});
  if(error) redirect('/learn/'+day+'?level='+level+'&error=Vocabulary%20could%20not%20be%20saved.%20Please%20try%20again.');
  revalidatePath('/vocabulary');
  revalidatePath('/dashboard');
  redirect('/vocabulary?saved=1');
}

export async function reviewVocabulary(formData:FormData) {
  const itemId=String(formData.get('vocabulary_item_id')||'');
  const confidence=Number(formData.get('confidence'));
  if(!/^[0-9a-f-]{36}$/i.test(itemId)||!Number.isInteger(confidence)||confidence<0||confidence>5) redirect('/vocabulary?error=Please%20choose%20a%20valid%20review%20rating.');
  const access=await getAnyJgtLearningAccess();
  if(!access.user||!access.allowed) redirect('/login?message=Sign%20in%20to%20review%20your%20vocabulary.');
  const {data:item}=await access.supabase.from('jgt_vocabulary_items').select('id').eq('id',itemId).eq('user_id',access.user.id).maybeSingle();
  if(!item) redirect('/vocabulary?error=Vocabulary%20item%20not%20found.');
  const reviewedAt=new Date();
  const next=new Date(reviewedAt.getTime()+intervals[confidence]*60*1000);
  const {error}=await access.supabase.from('jgt_vocabulary_reviews').insert({
    user_id:access.user.id,vocabulary_item_id:itemId,confidence,
    reviewed_at:reviewedAt.toISOString(),next_review_at:next.toISOString()
  });
  if(error) redirect('/vocabulary?error=Your%20review%20could%20not%20be%20saved.');
  revalidatePath('/vocabulary');
  revalidatePath('/dashboard');
  redirect('/vocabulary?saved=1');
}
