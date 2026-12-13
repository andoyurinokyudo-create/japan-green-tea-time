'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';

const levels = ['beginner', 'intermediate', 'advanced'] as const;

export async function toggleLessonProgress(formData: FormData) {
  const themeDay = Number(formData.get('theme_day'));
  const learningLevel = String(formData.get('learning_level') || '');
  const completed = String(formData.get('completed')) === 'true';

  if (!Number.isInteger(themeDay) || themeDay < 1 || themeDay > 28 || !levels.includes(learningLevel as typeof levels[number])) {
    redirect('/learn?error=That%20learning%20update%20was%20not%20valid.');
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?message=Please%20sign%20in%20again.');

  const { data: profile } = await supabase
    .from('profiles')
    .select('membership_plan, membership_status')
    .eq('id', user.id)
    .maybeSingle();

  if (profile?.membership_status !== 'active') {
    redirect('/membership');
  }

  const plan = profile.membership_plan;
  const allowedLevels = plan === 'complete' || plan === 'lifetime'
    ? levels
    : plan && levels.includes(plan as typeof levels[number])
      ? [plan]
      : [];

  if (!allowedLevels.includes(learningLevel as typeof levels[number])) {
    redirect('/learn?error=This%20level%20is%20not%20included%20in%20your%20membership.');
  }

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

  revalidatePath('/learn');
  revalidatePath('/dashboard');
  revalidatePath(`/learn/${themeDay}`);
  revalidatePath(`/episodes/${themeDay}`);
}
