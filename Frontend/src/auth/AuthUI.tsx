import {
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { passwordRules } from './validation';

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          inverse ? 'bg-white text-dm-navy' : 'bg-dm-navy text-white'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">description</span>
      </div>
      <span
        className={`text-[16px] font-bold tracking-tight ${
          inverse ? 'text-white' : 'text-dm-on-surface'
        }`}
      >
        DocuMind
      </span>
    </div>
  );
}

function BrandPresentation() {
  return (
    <div className="hidden lg:flex lg:w-[46%] lg:flex-col lg:justify-between bg-dm-navy-panel px-12 py-11 text-white">
      <BrandMark inverse />

      <div className="my-10">
        <p className="text-[26px] font-semibold leading-snug tracking-tight text-white">
          Your documents.
          <br />
          Smarter, simpler, organized.
        </p>
        <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/70">
          Upload, organize, and get answers from your documents in one calm,
          secure workspace.
        </p>

        {/* Understated abstract document stack */}
        <div className="relative mt-10 h-44 max-w-sm">
          <div className="absolute inset-x-6 top-0 h-32 rounded-xl border border-white/10 bg-white/[0.04]" />
          <div className="absolute inset-x-3 top-4 h-32 rounded-xl border border-white/15 bg-white/[0.07]" />
          <div className="absolute inset-x-0 top-8 rounded-xl border border-white/20 bg-white p-5 shadow-[0_8px_24px_rgba(2,36,72,0.16)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[17px] text-dm-navy">
                  picture_as_pdf
                </span>
                <span className="text-[13px] font-medium text-dm-on-surface">
                  Employment Contract.pdf
                </span>
              </div>
              <span className="rounded-full bg-[#D9FBE8] px-2 py-0.5 text-[11px] font-medium text-[#17633D]">
                Ready
              </span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-1.5 w-4/5 rounded-full bg-[#E2E8F0]" />
              <div className="h-1.5 w-full rounded-full bg-[#EDF1F5]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#EDF1F5]" />
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-dm-navy px-2.5 py-1.5 text-[12px] font-medium text-white">
              <span className="material-symbols-outlined text-[14px]">
                auto_awesome
              </span>
              Ask AI about this document
            </div>
          </div>
        </div>
      </div>

      <p className="text-[12px] text-white/50">© 2026 DocuMind</p>
    </div>
  );
}

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#FAFAFC]">
      <BrandPresentation />

      <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[420px]">
          <div className="mb-8 lg:hidden">
            <BrandMark />
          </div>

          <div className="rounded-xl border border-dm-border bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.06)] sm:p-8">
            <h1 className="text-[22px] font-semibold tracking-tight text-dm-on-surface">
              {title}
            </h1>
            <p className="mt-1.5 text-[14px] leading-relaxed text-dm-muted">
              {subtitle}
            </p>

            <div className="mt-7">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helper?: string;
};

export function TextField({
  label,
  error,
  helper,
  id,
  className = '',
  ...props
}: FieldProps) {
  const fieldId = id ?? props.name;
  const errorId = `${fieldId}-error`;
  const helperId = `${fieldId}-helper`;

  return (
    <div>
      <label
        htmlFor={fieldId}
        className="mb-1.5 block text-[13px] font-medium text-dm-on-surface"
      >
        {label}
      </label>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : helper ? helperId : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-[14px] text-dm-on-surface placeholder:text-[#94A3B8] transition focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
            : 'border-dm-border focus:border-dm-navy focus:ring-dm-navy/10'
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      ) : helper ? (
        <p id={helperId} className="mt-1.5 text-[12px] text-dm-muted">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function PasswordField({
  label,
  error,
  id,
  className = '',
  ...props
}: FieldProps) {
  const [visible, setVisible] = useState(false);
  const fieldId = id ?? props.name;

  return (
    <div>
      <label
        htmlFor={fieldId}
        className="mb-1.5 block text-[13px] font-medium text-dm-on-surface"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`w-full rounded-lg border bg-white px-3 py-2.5 pr-10 text-[14px] text-dm-on-surface placeholder:text-[#94A3B8] transition focus:outline-none focus:ring-2 ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
              : 'border-dm-border focus:border-dm-navy focus:ring-dm-navy/10'
          } ${className}`}
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((current) => !current)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-dm-muted transition hover:text-dm-navy"
        >
          <span className="material-symbols-outlined text-[18px]">
            {visible ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {error && (
        <p
          id={`${fieldId}-error`}
          role="alert"
          className="mt-1.5 text-[12px] text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordRequirements({ value }: { value: string }) {
  return (
    <ul className="mt-2.5 space-y-1">
      {passwordRules.map((rule) => {
        const passed = rule.test(value);
        return (
          <li
            key={rule.label}
            className={`flex items-center gap-1.5 text-[12px] ${
              passed ? 'text-[#17633D]' : 'text-dm-muted'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">
              {passed ? 'check_circle' : 'radio_button_unchecked'}
            </span>
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}

export function CheckboxField({
  children,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { children: ReactNode }) {
  return (
    <label className="flex items-start gap-2.5 text-[13px] text-dm-muted">
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-dm-border accent-dm-navy"
        {...props}
      />
      <span>{children}</span>
    </label>
  );
}

export function PrimaryButton({
  loading = false,
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      {...props}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-dm-navy px-4 py-2.5 text-[14px] font-medium text-white shadow-[0_1px_2px_rgba(2,36,72,0.14)] transition hover:bg-dm-navy-hover disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && (
        <span className="material-symbols-outlined animate-spin text-[17px]">
          progress_activity
        </span>
      )}
      {children}
    </button>
  );
}

export function GoogleButton({
  onClick,
  label = 'Continue with Google',
}: {
  onClick: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-dm-border bg-white px-4 py-2.5 text-[14px] font-medium text-dm-on-surface transition hover:bg-dm-surface-low"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#4285F4"
          d="M21.6 12.23c0-.7-.06-1.36-.18-2H12v3.79h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.99-4.3 2.99-7.31Z"
        />
        <path
          fill="#34A853"
          d="M12 22c2.7 0 4.96-.9 6.61-2.46l-3.23-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.08v2.58A10 10 0 0 0 12 22Z"
        />
        <path
          fill="#FBBC05"
          d="M6.41 13.88a6 6 0 0 1 0-3.76V7.54H3.08a10 10 0 0 0 0 8.92l3.33-2.58Z"
        />
        <path
          fill="#EA4335"
          d="M12 5.98c1.47 0 2.79.51 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.92 5.54l3.33 2.58c.79-2.36 2.99-4.14 5.59-4.14Z"
        />
      </svg>
      {label}
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="my-5 flex items-center gap-3">
      <span className="h-px flex-1 bg-dm-border" />
      <span className="text-[12px] text-dm-muted">or continue with</span>
      <span className="h-px flex-1 bg-dm-border" />
    </div>
  );
}

export function Notice({
  tone,
  children,
}: {
  tone: 'error' | 'success' | 'info';
  children: ReactNode;
}) {
  const styles = {
    error: 'border-red-200 bg-red-50 text-red-700',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    info: 'border-dm-border bg-dm-surface-low text-dm-muted',
  };

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border px-3 py-2.5 text-[13px] leading-relaxed ${styles[tone]}`}
    >
      {children}
    </div>
  );
}

export function AuthSwitch({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 text-center text-[13px] text-dm-muted">{children}</p>
  );
}

export function AuthLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="font-medium text-dm-navy transition hover:text-dm-navy-hover hover:underline"
    >
      {children}
    </Link>
  );
}
