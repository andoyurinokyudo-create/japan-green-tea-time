'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getJgtLearningAccess } from '../../lib/jgt/access';

export async function submitPilotFeedback(formData:FormData) {
  const type=String(formData.get('feedback_type')||'');
  const dayRaw=String(formData.get('theme_day')||'');
  const day=dayRaw?Number(dayRaw):null;
  const ratingRaw=String(formData.get('rating')||'');
  const rating=ratingRaw?Number(ratingRaw):null;
  const most=String(formData.get('most_valuable')||'').trim();
  const difficult=String(formData.get('difficult')||'').trim();
  const improvement=String(formData.get('improvement')||'').trim();
  const willingnessLevel=formData.get('willingness_level')==='yes';
  const willingnessComplete=formData.get('willingness_complete')==='yes';
  if(!['lesson','midpoint','end_of_pilot'].includes(type)||!rating||!Number.isInteger(rating)||rating<1||rating>5||!most||most.length>1200||difficult.length>1200||improvement.length>1200||(day!==null&&(!Number.isInteger(day)||day<1||day>28))) redirect('/pilot/feedback?error=Please%20complete%20the%20required%20feedback%20fields.');
  const access=await getJgtLearningAccess('beginner');
  if(!access.user||access.accessType!=='pilot'||!access.allowed) redirect('/login?message=Pilot%20feedback%20is%20available%20to%20active%20Founding%20Students.');
  const {error}=await access.supabase.from('jgt_pilot_feedback').insert({
    user_id:access.user.id,theme_day:day,feedback_type:type,rating,most_valuable:most,
    difficult,improvement,willingness_level:willingnessLevel,willingness_complete:willingnessComplete
  });
  if(error) redirect('/pilot/feedback?error=Your%20feedback%20could%20not%20be%20saved.%20Please%20try%20again.');
  await access.supabase.from('jgt_learning_events').insert({user_id:access.user.id,theme_day:day,event_type:'feedback_submitted',event_data:{feedback_type:type}});
  revalidatePath('/dashboard');
  redirect('/pilot/feedback?sent=1');
}
