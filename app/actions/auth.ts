'use server';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';
export async function signIn(formData: FormData) {
 const email=String(formData.get('email')||'').trim(), password=String(formData.get('password')||'');
 if(!email||!password) redirect('/login?error=Please%20enter%20your%20email%20and%20password.');
 const supabase=await createClient();
 const {error}=await supabase.auth.signInWithPassword({email,password});
 if(error) redirect('/login?error=We%20could%20not%20sign%20you%20in.%20Check%20your%20details%20and%20try%20again.');
 redirect('/dashboard');
}
export async function signUp(formData: FormData) {
 const email=String(formData.get('email')||'').trim(), password=String(formData.get('password')||'');
 const requestedPlan=String(formData.get('plan')||'').toLowerCase();
 const allowedPlans=['beginner','intermediate','advanced','complete'];
 const selectedPlan=allowedPlans.includes(requestedPlan)?requestedPlan:null;
 if(!email||password.length<8) redirect('/register?error=Enter%20a%20valid%20email%20and%20a%20password%20of%20at%20least%208%20characters.');
 const supabase=await createClient();
 const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'http://localhost:3000');
 const {error,data}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:siteUrl+'/auth/callback?next=/dashboard',data:selectedPlan?{selected_plan:selectedPlan}:{}}});
 if(error) redirect('/register?error=We%20could%20not%20create%20your%20account.%20Please%20try%20again.');
 if(data.session) redirect('/dashboard?welcome=1');
 redirect('/login?message=Please%20check%20your%20email%20to%20confirm%20your%20account%20before%20signing%20in.');
}
export async function signOut() {
 const supabase=await createClient(); await supabase.auth.signOut();
 redirect('/login?message=You%20have%20signed%20out.');
}
