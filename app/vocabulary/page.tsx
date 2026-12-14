import { redirect } from 'next/navigation';
import { Layout, PageHead } from '../../components/Site';
import { getAnyJgtLearningAccess } from '../../lib/jgt/access';
import { reviewVocabulary } from '../actions/vocabulary';
import './vocabulary.css';

export default async function VocabularyPage({searchParams}:{searchParams:Promise<{error?:string;saved?:string}>}) {
  const params=await searchParams;
  const access=await getAnyJgtLearningAccess();
  if(!access.user) redirect('/login?message=Sign%20in%20to%20view%20your%20vocabulary.');
  if(!access.allowed) redirect('/membership');
  const [{data:items},{data:reviews}]=await Promise.all([
    access.supabase.from('jgt_vocabulary_items').select('id,theme_day,japanese,reading,romaji,meaning,example_japanese,example_translation,notes,updated_at').eq('user_id',access.user.id).order('updated_at',{ascending:false}),
    access.supabase.from('jgt_vocabulary_reviews').select('vocabulary_item_id,confidence,next_review_at,reviewed_at').eq('user_id',access.user.id).order('reviewed_at',{ascending:false})
  ]);
  const latest=new Map<string,NonNullable<typeof reviews>[number]>();
  for(const review of reviews||[]) if(!latest.has(review.vocabulary_item_id)) latest.set(review.vocabulary_item_id,review);
  const due=(items||[]).filter(item=>{const review=latest.get(item.id);return !review||new Date(review.next_review_at)<=new Date();}).length;
  return <Layout><main className="member-page vocabulary-page">
    <PageHead eyebrow="Your JGT learning tools" title="Your Japanese vocabulary." description="Keep useful words from your lessons in one place and review them at a pace that helps them stick." />
    {params.error&&<p className="member-alert" role="alert">{params.error}</p>}
    {params.saved&&<p className="member-success" role="status">Your review has been saved. Your next review date has been updated.</p>}
    <section className="vocabulary-summary"><div><strong>{items?.length||0}</strong><span>saved words</span></div><div><strong>{due}</strong><span>ready to review</span></div><div><strong>{(items?.length||0)-due}</strong><span>scheduled for later</span></div></section>
    {!items?.length?<section className="member-panel"><h2>Your list is waiting.</h2><p>Open a lesson and choose “＋ Vocabulary” beside a word to save it here.</p><a className="member-inline-link" href="/learn/1">Start Day 1 →</a></section>:<section className="vocabulary-list">{items.map(item=>{const review=latest.get(item.id);const isDue=!review||new Date(review.next_review_at)<=new Date();return <article className="member-panel vocabulary-item" key={item.id}><div className="vocabulary-top"><span>DAY {item.theme_day||'—'}</span><span>{isDue?'Ready to review':'Next review '+new Date(review!.next_review_at).toLocaleDateString('en-GB')}</span></div><h2>{item.japanese}</h2><p className="vocabulary-reading">{item.reading||item.romaji||''}</p><p>{item.meaning}</p>{item.example_japanese&&<blockquote>{item.example_japanese}<small>{item.example_translation}</small></blockquote>}<form action={reviewVocabulary}><input type="hidden" name="vocabulary_item_id" value={item.id}/><label>How well did you remember it?<select name="confidence" defaultValue="3"><option value="0">0 · Forgot completely</option><option value="1">1 · Difficult</option><option value="2">2 · Needed effort</option><option value="3">3 · Remembered</option><option value="4">4 · Easy</option><option value="5">5 · Very easy</option></select></label><button className="member-submit" type="submit">Save review</button></form></article>})}</section>}
  </main></Layout>;
}
