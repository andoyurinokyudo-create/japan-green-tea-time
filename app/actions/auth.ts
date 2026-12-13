'use server';

import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createClient } from '../../lib/supabase/server';

const allowedPlans = ['beginner', 'intermediate', 'advanced', 'complete', 'lifetime'];

async function siteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  if (configuredUrl) return configuredUrl;

  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get('x-forwarded-host');
  const host = forwardedHost || requestHeaders.get('host');
  const forwardedProto = requestHeaders.get('x-forwarded-proto');
  const protocol = forwardedProto || (host?.includes('localhost') ? 'http' : 'https');
  if (host) return `${protocol}://${host}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

export async function signIn(formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  if (!email || !password) redirect('/login?error=Please%20enter%20your%20email%20and%20password.');
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    const message = error.code === 'email_not_confirmed' || error.message.toLowerCase().includes('email not confirmed')
      ? 'Please confirm your email address before signing in. If the link has expired, request a new confirmation email below.'
      : 'We could not sign you in. Check your details and try again.';
    redirect(`/login?error=${encodeURIComponent(message)}`);
  }
  redirect('/dashboard');
}

export async function signUp(formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');
  const requestedPlan = String(formData.get('plan') || '').toLowerCase();
  const selectedPlan = allowedPlans.includes(requestedPlan) ? requestedPlan : null;
  if (!email || password.length < 8) redirect('/register?error=Enter%20a%20valid%20email%20and%20a%20password%20of%20at%20least%208%20characters.');
  const supabase = await createClient();
  const { error, data } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: (await siteUrl()) + '/auth/callback?next=/dashboard',
      data: selectedPlan ? { selected_plan: selectedPlan } : {},
    },
  });
  if (error) {
    const planQuery = selectedPlan ? `&plan=${selectedPlan}` : '';
    redirect(`/register?error=${encodeURIComponent('We could not create your account. Please check your details and try again.')}${planQuery}`);
  }
  if (data.session) redirect('/dashboard?welcome=1');
  redirect('/login?message=Please%20check%20your%20email%20to%20confirm%20your%20account%20before%20signing%20in.');
}

export async function resendSignupConfirmation(formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  if (!email) redirect('/login?error=Please%20enter%20your%20email%20address.');
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: 'signup',
    email,
    options: { emailRedirectTo: (await siteUrl()) + '/auth/callback?next=/dashboard' },
  });
  if (error) {
    redirect(`/login?error=${encodeURIComponent('The confirmation email could not be sent just now. Please wait before trying again.')}`);
  }
  redirect('/login?message=If%20your%20account%20is%20awaiting%20confirmation,%20a%20new%20email%20has%20been%20sent.%20Please%20check%20your%20inbox%20and%20spam%20folder.');
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get('email') || '').trim();
  if (!email) redirect('/login?error=Please%20enter%20your%20email%20address.');
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: (await siteUrl()) + '/auth/confirm?next=/reset-password',
  });
  if (error) {
    redirect(`/login?error=${encodeURIComponent('We could not send a password reset email just now. Please wait and try again.')}`);
  }
  redirect('/login?message=If%20an%20account%20exists%20for%20that%20address,%20a%20new%20password%20reset%20email%20has%20been%20sent.');
}

export async function verifyPasswordRecovery(formData: FormData) {
  const tokenHash = String(formData.get('token_hash') || '').trim();
  if (!tokenHash || tokenHash.length > 512) {
    redirect('/login?error=This%20password%20reset%20link%20is%20invalid.%20Please%20request%20a%20new%20one.');
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'recovery' });
  if (error) {
    redirect('/login?error=This%20password%20reset%20link%20has%20expired%20or%20was%20already%20used.%20Please%20request%20a%20new%20one.');
  }
  redirect('/reset-password');
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get('password') || '');
  if (password.length < 8) redirect('/reset-password?error=Use%20a%20password%20of%20at%20least%208%20characters.');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login?error=Please%20open%20the%20password%20reset%20link%20from%20your%20email%20again.');
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect('/reset-password?error=Your%20password%20could%20not%20be%20updated.%20Please%20try%20again.');
  redirect('/dashboard?welcome=1');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login?message=You%20have%20signed%20out.');
}
