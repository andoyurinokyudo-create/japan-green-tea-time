import Link from 'next/link';
import { signIn } from '../actions/auth';
import { Layout, PageHead } from '../../components/Site';

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const params = await searchParams;
  return <Layout><main className="member-page"><PageHead eyebrow="Your JGT account" title="Welcome back." description="Sign in to continue your Japan Green Tea Time learning journey." />
    <section className="member-panel">
      {params.error && <p className="member-alert" role="alert">{params.error}</p>}
      {params.message && <p className="member-success" role="status">{params.message}</p>}
      <form action={signIn} className="member-form">
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="member-submit" type="submit">Sign in</button>
      </form>
      <p className="member-switch">New to JGT? <Link href="/register">Create an account</Link></p>
    </section>
  </main></Layout>;
}
