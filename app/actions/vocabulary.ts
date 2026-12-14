'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAnyJgtLearningAccess } from '../../lib/jgt/access';

const intervals=[10,1440,4320,10080,20160,43200];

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
