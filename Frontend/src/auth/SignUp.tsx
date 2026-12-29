import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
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
  PasswordRequirements,
  PrimaryButton,
  TextField,
} from './AuthUI';
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
  wait,
} from './validation';

type Errors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
};

function SignUp() {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  function clearError(field: keyof Errors) {
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError('');
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setNotice('');

    const nextErrors: Errors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword, password),
      terms: agreed ? undefined : 'Please accept the Terms and Privacy Policy.',
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setLoading(true);
    await wait();
    const result = signUp(name, email, password);
    setLoading(false);

    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    navigate('/verify-email');
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing your documents and getting more from them with AI."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError && <Notice tone="error">{formError}</Notice>}

        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Yasmin Bushra"
          value={name}
          error={errors.name}
          onChange={(event) => {
            setName(event.target.value);
            clearError('name');
          }}
        />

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
            clearError('email');
          }}
        />

        <div>
          <PasswordField
            label="Password"
            name="password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value);
              clearError('password');
            }}
          />
          <PasswordRequirements value={password} />
        </div>

        <PasswordField
          label="Confirm password"
          name="confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          error={errors.confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            clearError('confirmPassword');
          }}
        />

        <div>
          <CheckboxField
            checked={agreed}
            onChange={(event) => {
              setAgreed(event.target.checked);
              clearError('terms');
            }}
          >
            I agree to the{' '}
            <button
              type="button"
              onClick={() =>
                setNotice('Terms of Service is a placeholder — no legal page is linked yet.')
              }
              className="font-medium text-dm-navy hover:underline"
            >
              Terms of Service
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() =>
                setNotice('Privacy Policy is a placeholder — no legal page is linked yet.')
              }
              className="font-medium text-dm-navy hover:underline"
            >
              Privacy Policy
            </button>
            .
          </CheckboxField>
          {errors.terms && (
            <p role="alert" className="mt-1.5 text-[12px] text-red-600">
              {errors.terms}
            </p>
          )}
        </div>

        {notice && <Notice tone="info">{notice}</Notice>}

        <PrimaryButton type="submit" loading={loading}>
          {loading ? 'Creating account...' : 'Create account'}
        </PrimaryButton>
      </form>

      <OrDivider />

      <GoogleButton
        label="Sign up with Google"
        onClick={() =>
          setNotice('Google sign-up is a placeholder — no OAuth provider is connected yet.')
        }
      />

      <AuthSwitch>
        Already have an account? <AuthLink to="/login">Sign in</AuthLink>
      </AuthSwitch>
    </AuthLayout>
  );
}

export default SignUp;
