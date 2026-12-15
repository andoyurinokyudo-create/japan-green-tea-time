'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getJgtLearningAccess } from '../../lib/jgt/access';

const levels = ['beginner', 'intermediate', 'advanced'] as const;

export async function saveWritingDraft(formData:FormData) {
  const themeDay=Number(formData.get('theme_day'));
  const learningLevel=String(formData.get('learning_level')||'');
  const draftText=String(formData.get('draft_text')||'');
  if(!Number.isInteger(themeDay)||themeDay<1||themeDay>28
    ||!levels.includes(learningLevel as typeof levels[number])
    ||draftText.length>5000) {
    redirect('/learn?error=Your%20writing%20draft%20could%20not%20be%20saved.');
  }
  const access=await getJgtLearningAccess(learningLevel as typeof levels[number]);
  if(!access.user) redirect('/login?message=Sign%20in%20to%20save%20your%20writing%20draft.');
  if(!access.allowed) redirect('/membership?message=This%20learning%20level%20is%20not%20included%20in%20your%20access.');
  const {error}=await access.supabase.from('jgt_writing_drafts').upsert({
    user_id:access.user.id,theme_day:themeDay,learning_level:learningLevel,
    draft_text:draftText,updated_at:new Date().toISOString()
  },{onConflict:'user_id,theme_day,learning_level'});
  if(error) redirect('/learn/'+themeDay+'?level='+learningLevel+'&error=Your%20draft%20could%20not%20be%20synced%20yet.%20Please%20try%20again.');
  revalidatePath('/dashboard');
  revalidatePath('/learn/'+themeDay);
  redirect('/learn/'+themeDay+'?level='+learningLevel+'&draft=saved');
}

export async function toggleLessonProgress(formData: FormData) {
  const themeDay = Number(formData.get('theme_day'));
  const learningLevel = String(formData.get('learning_level') || '');
  const completed = String(formData.get('completed')) === 'true';

  if (!Number.isInteger(themeDay) || themeDay < 1 || themeDay > 28 || !levels.includes(learningLevel as typeof levels[number])) {
    redirect('/learn?error=That%20learning%20update%20was%20not%20valid.');
  }

  const access=await getJgtLearningAccess(learningLevel as typeof levels[number]);
  const supabase=access.supabase;
  const user=access.user;
  if(!user) redirect('/login?message=Please%20sign%20in%20again.');
  if(!access.allowed) redirect('/membership?message=This%20learning%20level%20is%20not%20included%20in%20your%20access.');

  const { data: existing, error: lookupError } = await supabase
    .from('lesson_progress')
    .select('id')
    .eq('user_id', user.id)
    .eq('theme_day', themeDay)
    .eq('learning_level', learningLevel)
    .maybeSingle();

  if (lookupError) redirect('/learn?error=We%20could%20not%20load%20your%20progress.%20Please%20try%20again.');

  const result = existing
    ? await supabase.from('lesson_progress').update({ completed, updated_at: new Date().toISOString() }).eq('id', existing.id)
    : await supabase.from('lesson_progress').insert({ user_id: user.id, theme_day: themeDay, learning_level: learningLevel, completed });

  if (result.error) {
    redirect('/learn?error=Your%20progress%20could%20not%20be%20saved.%20Please%20try%20again.');
  }

  // lesson_progress remains the learner's source of truth. Do not inflate
  // administrator engagement metrics with client-writable event rows.
  revalidatePath('/learn');
  revalidatePath('/dashboard');
  revalidatePath(`/learn/${themeDay}`);
  revalidatePath(`/episodes/${themeDay}`);
}
