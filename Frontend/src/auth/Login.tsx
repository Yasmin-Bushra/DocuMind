import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';
import {
  AuthLink,
  AuthLayout,
  AuthSwitch,
  CheckboxField,
  GoogleButton,
  Notice,
  OrDivider,
  PasswordField,
  PrimaryButton,
  TextField,
} from './AuthUI';
import { validateEmail, wait } from './validation';

type LocationState = { from?: string; email?: string; verified?: boolean };

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state ?? {}) as LocationState;
  const { signIn, sessionExpired } = useAuth();

  const [email, setEmail] = useState(state.email ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setNotice('');

    const nextErrors = {
      email: validateEmail(email),
      password: password ? undefined : 'Password is required.',
    };
    setErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    setLoading(true);
    await wait();
    const result = signIn(email, password, remember);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    navigate(state.from ?? '/dashboard', { replace: true });
  }

  const needsVerification = formError.includes('verify your email');

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to your documents."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {state.verified && (
          <Notice tone="success">
            Your email is verified. You can now sign in to your workspace.
          </Notice>
        )}

        {sessionExpired && (
          <Notice tone="info">
            Your session has expired. Please sign in again.
          </Notice>
        )}

        {formError && (
          <Notice tone="error">
            {formError}{' '}
            {needsVerification && <AuthLink to="/verify-email">Verify email</AuthLink>}
          </Notice>
        )}

        {notice && <Notice tone="info">{notice}</Notice>}

        <TextField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
            setFormError('');
          }}
        />

        <div>
          <PasswordField
            label="Password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              setErrors((current) => ({ ...current, password: undefined }));
              setFormError('');
            }}
          />
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <CheckboxField
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            >
              Remember me
            </CheckboxField>
            <Link
              to="/forgot-password"
              className="shrink-0 text-[13px] font-medium text-dm-navy transition hover:text-dm-navy-hover hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <PrimaryButton type="submit" loading={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </PrimaryButton>
      </form>

      <OrDivider />

      <GoogleButton
        onClick={() =>
          setNotice('Google sign-in is a placeholder — no OAuth provider is connected yet.')
        }
      />

      <AuthSwitch>
        Don&apos;t have an account? <AuthLink to="/signup">Create one</AuthLink>
      </AuthSwitch>

      <p className="mt-5 text-center text-[12px] text-dm-muted">
        Demo account: <span className="font-medium">yasmin@gmail.com</span> /{' '}
        <span className="font-medium">DocuMind123!</span>
      </p>
    </AuthLayout>
  );
}

export default Login;
