import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import {
  AuthLink,
  AuthLayout,
  AuthSwitch,
  Notice,
  PrimaryButton,
} from './AuthUI';
import { wait } from './validation';

function VerifyEmail() {
  const navigate = useNavigate();
  const { pendingEmail, completeVerification } = useAuth();

  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  async function handleResend() {
    setResending(true);
    await wait(600);
    setResending(false);
    setResent(true);
  }

  async function handleConfirm() {
    setVerifying(true);
    await wait(600);
    setVerifying(false);
    setVerified(true);
  }

  function handleContinue() {
    const user = completeVerification();
    if (user) {
      navigate('/dashboard', { replace: true });
    } else {
      navigate('/signup', { replace: true });
    }
  }

  if (verified) {
    return (
      <AuthLayout
        title="Email verified"
        subtitle="Your address is confirmed and your DocuMind workspace is ready."
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9FBE8] text-[#17633D]">
            <span className="material-symbols-outlined text-[24px]">check</span>
          </div>
          <p className="mt-4 text-[13px] text-dm-muted">
            {pendingEmail || 'Your email'} has been verified.
          </p>
        </div>

        <div className="mt-6">
          <PrimaryButton loading={verifying} onClick={handleContinue}>
            Continue to dashboard
          </PrimaryButton>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="We sent a verification link to your inbox. Confirm your email to finish setting up your account."
    >
      <div className="rounded-lg border border-dm-border bg-dm-surface-low px-3.5 py-3 text-center">
        <p className="text-[12px] text-dm-muted">Verification sent to</p>
        <p className="mt-0.5 truncate text-[14px] font-medium text-dm-on-surface">
          {pendingEmail || 'your@email.com'}
        </p>
      </div>

      {resent && (
        <div className="mt-4">
          <Notice tone="success">Verification email sent again.</Notice>
        </div>
      )}

      <div className="mt-5 space-y-3">
        <PrimaryButton loading={verifying} onClick={handleConfirm}>
          {verifying ? 'Checking...' : "I've verified my email"}
        </PrimaryButton>

        <button
          type="button"
          disabled={resending}
          onClick={handleResend}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dm-border bg-white px-4 py-2.5 text-[14px] font-medium text-dm-on-surface transition hover:bg-dm-surface-low disabled:cursor-not-allowed disabled:opacity-60"
        >
          {resending && (
            <span className="material-symbols-outlined animate-spin text-[17px]">
              progress_activity
            </span>
          )}
          {resending ? 'Sending...' : 'Resend verification email'}
        </button>
      </div>

      <AuthSwitch>
        Need a different address? <AuthLink to="/signup">Change email</AuthLink>
      </AuthSwitch>
    </AuthLayout>
  );
}

export default VerifyEmail;
