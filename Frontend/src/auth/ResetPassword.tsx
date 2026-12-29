import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import {
  AuthLayout,
  AuthLink,
  AuthSwitch,
  PasswordField,
  PasswordRequirements,
  PrimaryButton,
} from './AuthUI';
import {
  validateConfirmPassword,
  validatePassword,
  wait,
} from './validation';

function ResetPassword() {
  const navigate = useNavigate();
  const { resetEmail, resetPassword } = useAuth();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = {
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword, password),
    };
    setErrors(nextErrors);
    if (nextErrors.password || nextErrors.confirmPassword) return;

    setLoading(true);
    await wait();
    resetPassword(password);
    setLoading(false);
    setDone(true);
  }

  if (done) {
    return (
      <AuthLayout
        title="Password updated"
        subtitle="Your password has been reset successfully."
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9FBE8] text-[#17633D]">
            <span className="material-symbols-outlined text-[24px]">
              check
            </span>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-dm-muted">
            You can now sign in to DocuMind with your new password.
          </p>
        </div>

        <div className="mt-6">
          <PrimaryButton onClick={() => navigate('/login', { state: { email: resetEmail || undefined } })}>
            Sign in
          </PrimaryButton>
        </div>

        <AuthSwitch>
          <AuthLink to="/login">Back to login</AuthLink>
        </AuthSwitch>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create a new password"
      subtitle="Choose a strong password you haven't used before on DocuMind."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <PasswordField
            label="New password"
            name="password"
            autoComplete="new-password"
            placeholder="Enter a new password"
            value={password}
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((current) => ({ ...current, password: undefined }));
            }}
          />
          <PasswordRequirements value={password} />
        </div>

        <PasswordField
          label="Confirm new password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your new password"
          value={confirmPassword}
          error={errors.confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setErrors((current) => ({ ...current, confirmPassword: undefined }));
          }}
        />

        <PrimaryButton type="submit" loading={loading}>
          {loading ? 'Resetting password...' : 'Reset password'}
        </PrimaryButton>
      </form>

      <AuthSwitch>
        Remember your password? <AuthLink to="/login">Sign in</AuthLink>
      </AuthSwitch>
    </AuthLayout>
  );
}

export default ResetPassword;
