import { useState, type FormEvent } from 'react';
import { useAuth } from './useAuth';
import {
  AuthLink,
  AuthLayout,
  AuthSwitch,
  Notice,
  PrimaryButton,
  TextField,
} from './AuthUI';
import { validateEmail, wait } from './validation';

function ForgotPassword() {
  const { requestReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [sending, setSending] = useState(false);
  const [resent, setResent] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextError = validateEmail(email);
    setError(nextError);
    if (nextError) return;

    setSending(true);
    await wait();
    requestReset(email);
    setSending(false);
    setSentTo(email.trim());
    setResent(false);
  }

  async function handleResend() {
    setSending(true);
    await wait(600);
    setSending(false);
    setResent(true);
  }

  if (sentTo) {
    return (
      <AuthLayout
        title="Check your inbox"
        subtitle="We've sent password reset instructions to your email address."
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-dm-secondary-container text-dm-navy">
            <span className="material-symbols-outlined text-[24px]">
              mark_email_read
            </span>
          </div>
          <p className="mt-4 text-[14px] font-medium text-dm-on-surface">
            {sentTo}
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-dm-muted">
            Open the link in the email to choose a new password. If you don&apos;t
            see it, check your spam folder.
          </p>
        </div>

        {resent && (
          <div className="mt-5">
            <Notice tone="success">Reset link sent again.</Notice>
          </div>
        )}

        <div className="mt-6 space-y-3">
          <PrimaryButton loading={sending} onClick={handleResend}>
            {sending ? 'Sending...' : 'Send again'}
          </PrimaryButton>
          <AuthLink to="/reset-password">
            <span className="block rounded-lg border border-dm-border py-2.5 text-center font-medium text-dm-navy transition hover:bg-dm-surface-low">
              Continue to reset password
            </span>
          </AuthLink>
        </div>

        <AuthSwitch>
          <AuthLink to="/login">Back to sign in</AuthLink>
        </AuthSwitch>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your registered email address and we'll send you a link to reset your password."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          error={error}
          onChange={(event) => {
            setEmail(event.target.value);
            setError('');
          }}
        />

        <PrimaryButton type="submit" loading={sending}>
          {sending ? 'Sending reset link...' : 'Send reset link'}
        </PrimaryButton>
      </form>

      <AuthSwitch>
        <AuthLink to="/login">Back to sign in</AuthLink>
      </AuthSwitch>
    </AuthLayout>
  );
}

export default ForgotPassword;
