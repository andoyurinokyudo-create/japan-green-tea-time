import { updatePassword } from '../actions/auth';
import { Layout, PageHead } from '../../components/Site';

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <Layout><main className="member-page"><PageHead eyebrow="Your JGT account" title="Choose a new password." description="Set a new password for your Japan Green Tea Time account." />
    <section className="member-panel">
      {params.error && <p className="member-alert" role="alert">{params.error}</p>}
      <form action={updatePassword} className="member-form">
        <label>New password<input name="password" type="password" autoComplete="new-password" minLength={8} required /><small>Use at least 8 characters.</small></label>
        <button className="member-submit" type="submit">Update password</button>
      </form>
    </section>
  </main></Layout>;
}
