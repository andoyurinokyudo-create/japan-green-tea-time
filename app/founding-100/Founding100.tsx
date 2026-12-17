'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {getSupabaseBrowserClient} from '../../lib/supabase/client';

type FeedbackRow={id:string;category:string;rating:number;message:string;public_testimonial_opt_in:boolean;is_published:boolean;created_at:string};
export default function Founding100(){
 const supabase=useMemo(()=>getSupabaseBrowserClient(),[]);
 const [remaining,setRemaining]=useState<number|null>(null);
 const [user,setUser]=useState<{id:string;email?:string}|null>(null);
 const [isTester,setIsTester]=useState(false);
 const [feedback,setFeedback]=useState<FeedbackRow[]>([]);
 const [name,setName]=useState('');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [category,setCategory]=useState('lesson');
 const [rating,setRating]=useState(5);
 const [comment,setComment]=useState('');
 const [testimonial,setTestimonial]=useState(false);
 const [signin,setSignin]=useState(false);
 async function load(){
  if(!supabase)return;
  const [{data:{user:u}},{data:count}]=await Promise.all([supabase.auth.getUser(),supabase.rpc('jgt_founding_100_places_remaining')]);
  setRemaining(typeof count==='number'?count:null);
  if(!u){setUser(null);setIsTester(false);setFeedback([]);return;}
  setUser({id:u.id,email:u.email});
  const [{data:tester},{data:rows}]=await Promise.all([
   supabase.from('jgt_beta_testers').select('user_id').eq('user_id',u.id).maybeSingle(),
   supabase.from('jgt_tester_feedback').select('id,category,rating,message,public_testimonial_opt_in,is_published,created_at').eq('user_id',u.id).order('created_at',{ascending:false})
  ]);
  setIsTester(!!tester);setFeedback((rows??[]) as FeedbackRow[]);
 }
 useEffect(()=>{void load();if(!supabase)return;const {data:{subscription}}=supabase.auth.onAuthStateChange(()=>{queueMicrotask(()=>void load())});return()=>subscription.unsubscribe()},[supabase]);
 async function register(e:React.FormEvent){
  e.preventDefault();if(!supabase)return;setBusy(true);setMessage('');
  if(signin){const {error}=await supabase.auth.signInWithPassword({email,password});if(error)setMessage(error.message);else{setMessage('Welcome back. Loading your tester space…');await load()}setBusy(false);return}
  const {data,error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name,preferred_language:'en',jgt_beta_program:'founding_100'},emailRedirectTo:window.location.origin+'/auth/callback?next=/founding-100'}});
  if(error)setMessage(error.message);
  else if(!data.session)setMessage('Your registration has been received. Please confirm your email using the link we sent, then return here to sign in. Your free tester access will be waiting.');
  else{setMessage('Welcome to the Founding 100! Your free tester access is active.');await load()}
  setBusy(false);
 }
 async function submitFeedback(e:React.FormEvent){
  e.preventDefault();if(!supabase||!user)return;setBusy(true);setMessage('');
  const {error}=await supabase.from('jgt_tester_feedback').insert({user_id:user.id,category,rating,message:comment.trim(),public_testimonial_opt_in:testimonial});
  if(error)setMessage(error.message);else{setComment('');setTestimonial(false);setMessage('Thank you — your feedback has been saved privately for the JGT team.');await load()}
  setBusy(false);
 }
 async function signOut(){if(supabase){await supabase.auth.signOut();setUser(null);setIsTester(false)}}
 if(!supabase)return <section className="section"><p>Tester registration is not configured in this preview.</p></section>;
 return <section className="section beta-section">
  <div className="beta-intro"><div className="eyebrow">Free early access · Limited to 100 people</div><h2>Be part of the beginning.</h2><p className="sectionintro">Experience JGT as a premium Japanese-learning and cultural discovery project. Begin by listening to podcasts, Japanese music and sounds from everyday life; then explore the language, stories and cultural context through guided lessons, practical activities and quizzes. Your feedback will help us shape the experience.</p><div className="beta-counter"><strong>{remaining===null?'—':100-remaining}<span> / 100</span></strong><small>tester places claimed</small><div className="beta-track"><span style={{width:remaining===null?'0%':((100-remaining))+'%'}}/></div><small>{remaining===null?'Checking availability…':remaining===0?'The first 100 places are full.':'Places are allocated first come, first served.'}</small></div></div>
  {!user?<div className="beta-form-card"><div className="eyebrow">Join the Founding 100</div><h2>{signin?'Welcome back.':'Create your free tester account.'}</h2><p className="sectionintro">{signin?'Sign in to access your tester space.':'No payment details. No subscription. The first 100 successful registrations receive free Complete-level beta access. Email confirmation may be required before you can sign in.'}</p><form className="member-form" onSubmit={register}>{!signin&&<label>Your name<input value={name} onChange={e=>setName(e.target.value)} required autoComplete="name"/></label>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={8} required autoComplete={signin?'current-password':'new-password'}/></label><button className="button" disabled={busy||(!signin&&remaining===0)}>{busy?'Please wait…':signin?'Sign in':'Claim a free tester place'}</button></form><button className="textlink member-switch" onClick={()=>{setSignin(!signin);setMessage('')}}>{signin?'Need an account? Join the Founding 100':'Already registered? Sign in'}</button>{message&&<p className="member-message" role="status">{message}</p>}<p className="beta-privacy">By registering, you agree that your account information will be used to provide beta access and manage the tester programme. Feedback is private by default. Public use of a testimonial requires your separate permission and editorial approval.</p></div>
  :<div className="beta-form-card"><div className="member-welcome"><div><div className="eyebrow">Your tester space</div><h2>{isTester?'Yoohoo! You’re in.':'Account signed in'}</h2><p>{user.email}</p></div><button className="member-signout" onClick={signOut}>Sign out</button></div>{isTester?<><div className="beta-active-note">Your Founding 100 access is active. <Link href="/your-jgt-space">Enter Your JGT Space →</Link></div><h3 className="beta-feedback-title">Tell us what you think.</h3><p className="sectionintro">Your feedback is visible only to the JGT team unless you separately opt in to public testimonial use. Opting in does not automatically publish it.</p><form className="member-form" onSubmit={submitFeedback}><label>What is your feedback about?<select value={category} onChange={e=>setCategory(e.target.value)}><option value="lesson">Lessons and learning</option><option value="podcast">Podcast and listening</option><option value="quiz">Quizzes and exercises</option><option value="website">Website design and navigation</option><option value="account">Account and member space</option><option value="other">Something else</option></select></label><label>How would you rate the experience?<select value={rating} onChange={e=>setRating(Number(e.target.value))}><option value={5}>5 — Excellent</option><option value={4}>4 — Very good</option><option value={3}>3 — Good</option><option value={2}>2 — Needs improvement</option><option value={1}>1 — Poor</option></select></label><label>Your feedback<textarea value={comment} onChange={e=>setComment(e.target.value)} minLength={10} maxLength={3000} rows={5} required placeholder="What worked well? What was confusing? What should we improve?"/></label><label className="beta-consent"><input type="checkbox" checked={testimonial} onChange={e=>setTestimonial(e.target.checked)}/> I give permission for the JGT team to consider this comment for a public testimonial. I understand it will still require review and will not be published automatically.</label><button className="button" disabled={busy||comment.trim().length<10}>{busy?'Saving…':'Send feedback'}</button></form>{message&&<p className="member-message" role="status">{message}</p>}<div className="beta-feedback-list"><h3>Your previous feedback</h3>{feedback.length?feedback.map(f=><article key={f.id}><small>{f.category} · {f.rating}/5 · {new Date(f.created_at).toLocaleDateString()}</small><p>{f.message}</p><span>{f.is_published?'Published with approval':f.public_testimonial_opt_in?'Permission requested — not published':'Private feedback'}</span></article>):<p className="sectionintro">Your feedback submissions will appear here.</p>}</div></>:<p className="sectionintro">This account is not registered in the Founding 100 programme. If you believe this is an error, contact the JGT team.</p>}</div>}
  <div className="beta-details"><h3>What you receive</h3><ul><li>Free Complete-level access to all three learning pathways during the beta.</li><li>Access to the 28-theme learning programme, with listening-led lessons and cultural discoveries.</li><li>A direct channel to report bugs, suggest improvements and suggest podcast, music and lesson topics.</li><li>No payment card, paid subscription or automatic conversion to a paid plan.\n<li>Music and third-party media will be featured through authorised sources, official embeds or permission-based use.</li></li></ul><p className="beta-privacy">The tester programme is currently hosted on a separate testing database. Feedback is not public by default. Account registration requires email confirmation if enabled in the testing project's authentication settings.</p></div>
 </section>
}
