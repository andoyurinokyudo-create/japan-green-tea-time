import { verifyPasswordRecovery } from '../../actions/auth';
import { Layout, PageHead } from '../../../components/Site';

export default async function AuthConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token_hash?: string; type?: string; next?: string }>;
}) {
  const params = await searchParams;
  const isRecovery = params.type === 'recovery';
  const tokenHash = params.token_hash || '';

  return (
    <Layout>
      <main className="member-page">
        <PageHead
          eyebrow="Your JGT account"
          title={isRecovery ? 'Continue to password reset.' : 'Check your email link.'}
          description={
            isRecovery
              ? 'For your security, the reset link is verified only after you press the button below.'
              : 'This link is not a valid password recovery link.'
          }
        />
        <section className="member-panel">
          {isRecovery && tokenHash ? (
            <form action={verifyPasswordRecovery} className="member-form">
              <input type="hidden" name="token_hash" value={tokenHash} />
              <button className="member-submit" type="submit">Continue to choose a new password</button>
            </form>
          ) : (
            <p className="member-alert" role="alert">
              This password reset link is incomplete or invalid. Please request a new one from the JGT login page.
            </p>
          )}
        </section>
      </main>
    </Layout>
  );
}
