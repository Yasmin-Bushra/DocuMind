import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import MainLayout from '../components/MainLayout';
import { useAuth } from '../auth/useAuth';
import { validateEmail, validateName } from '../auth/validation';

const settingsSections = [
  {
    id: 'profile',
    label: 'Profile',
    icon: 'person',
    description: 'Your personal details and profile photo.',
  },
  {
    id: 'security',
    label: 'Account & Security',
    icon: 'lock',
    description: 'Password, sign-in methods, and account protection.',
    upcomingTitle: 'Password and sign-in protection',
    upcomingBody:
      'Password changes, two-factor authentication, and active sessions will be available here soon.',
  },
  {
    id: 'preferences',
    label: 'Preferences',
    icon: 'tune',
    description: 'Workspace display and default behavior.',
    upcomingTitle: 'Workspace preferences',
    upcomingBody:
      'Default view, language, and document organization preferences will be available here soon.',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: 'notifications',
    description: 'Email and workspace activity alerts.',
    upcomingTitle: 'Email and activity notifications',
    upcomingBody:
      'Email digests, sharing updates, and product announcements will be configurable here soon.',
  },
  {
    id: 'storage',
    label: 'Storage',
    icon: 'database',
    description: 'Document storage and retention settings.',
    upcomingTitle: 'Document storage settings',
    upcomingBody:
      'Storage retention and file management preferences will be available here soon.',
  },
] as const;

type SectionId = (typeof settingsSections)[number]['id'];

type ProfileFields = {
  accountType?: string;
  createdAt?: string;
};

function formatDate(value: string): string | null {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border bg-white px-3 py-2.5 text-[13px] text-slate-800 transition placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-200 hover:border-slate-300 focus:border-dm-primary/40 focus:ring-dm-primary/10'
  }`;
}

function Settings() {
const { user, updateProfile } = useAuth();

  const initialName = user?.name ?? 'Yasmin Bushra';
  const initialEmail = user?.email ?? 'yasmin@gmail.com';

  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [profileName, setProfileName] = useState(initialName);
  const [profileEmail, setProfileEmail] = useState(initialEmail);
  const [fullName, setFullName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saved, setSaved] = useState(false);

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const photoUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    };
  }, []);

  const activeItem =
    settingsSections.find((item) => item.id === activeSection) ??
    settingsSections[0];

  const isDirty = fullName !== profileName || email !== profileEmail;

  const initials = (profileName || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const { accountType, createdAt } = (user ?? {}) as ProfileFields;
  const formattedCreatedAt = createdAt ? formatDate(createdAt) : null;
  const hasAccountDetails = Boolean(accountType || formattedCreatedAt);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const nextUrl = URL.createObjectURL(file);
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    photoUrlRef.current = nextUrl;
    setPhotoUrl(nextUrl);
  }

  function handleRemovePhoto() {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    photoUrlRef.current = null;
    setPhotoUrl(null);
  }


 function handleSave(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const cleanName = fullName.trim();
  const cleanEmail = email.trim().toLowerCase();

  const newErrors: { name?: string; email?: string } = {};

  const nameError = validateName(cleanName);
  const emailError = validateEmail(cleanEmail);

  if (nameError) newErrors.name = nameError;
  if (emailError) newErrors.email = emailError;

  setErrors(newErrors);
  setSaved(false);

  if (Object.keys(newErrors).length > 0) {
    return;
  }

  const result = updateProfile(cleanName, cleanEmail);

  if (!result.ok) {
    if (result.error.toLowerCase().includes('email')) {
      setErrors({ email: result.error });
    }
    return;
  }

  setProfileName(cleanName);
  setProfileEmail(cleanEmail);
  setFullName(cleanName);
  setEmail(cleanEmail);
  setSaved(true);
}

  function handleDiscard() {
    setFullName(profileName);
    setEmail(profileEmail);
    setErrors({});
    setSaved(false);
  }

  return (
    <MainLayout>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
        {/* Page heading — matches Dashboard / Documents */}
        <div className="mb-7">
          <h1 className="text-[22px] font-semibold tracking-tight text-slate-900">
            Settings
          </h1>
      
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-7 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
          {/* Settings navigation */}
          <aside className="min-w-0 border-b border-slate-200/80 pb-3 md:border-b-0 md:pb-0 md:pt-1">
            <nav
              aria-label="Settings sections"
              className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-col md:gap-0.5 md:overflow-visible md:px-0"
            >
              {settingsSections.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveSection(item.id)}
                    className={`group flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dm-primary md:w-full ${
                      isActive
                        ? 'bg-dm-primary-container font-semibold text-dm-primary'
                        : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span
                      style={{ fontSize: 18 }}
                      className={`material-symbols-outlined ${
                        isActive
                          ? 'text-dm-primary'
                          : 'text-slate-400 group-hover:text-slate-500'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main settings content */}
          <section className="min-w-0">
            {activeSection === 'profile' ? (
              <div className="space-y-5">
                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  {/* Profile overview */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-dm-primary-container text-dm-primary ring-1 ring-inset ring-dm-primary/10">
                        {photoUrl ? (
                          <img
                            src={photoUrl}
                            alt={profileName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="text-[22px] font-semibold tracking-tight">
                            {initials}
                          </span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-[16px] font-semibold tracking-tight text-slate-900">
                          {profileName}
                        </p>
                        <p className="mt-0.5 truncate text-[13px] text-slate-500">
                          {profileEmail}
                        </p>

                        <div className="mt-2.5 flex items-center gap-3">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={handlePhotoChange}
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-600 shadow-[0_1px_1px_rgba(0,0,0,0.02)] transition hover:bg-slate-50 hover:text-slate-900"
                          >
                            Change photo
                          </button>
                          {photoUrl && (
                            <button
                              type="button"
                              onClick={handleRemovePhoto}
                              className="text-[12px] font-medium text-slate-500 transition hover:text-slate-800"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Personal information */}
                  <div className="border-t border-slate-100 p-5 sm:p-6">
                    <h2 className="text-[15px] font-semibold text-slate-900">
                      Personal information
                    </h2>
                    <p className="mt-1 text-[13px] text-slate-500">
                      Update your name and the email address associated with
                      your account.
                    </p>

                    <form onSubmit={handleSave} noValidate className="mt-5">
                      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        <div>
                          <label
                            htmlFor="settings-full-name"
                            className="mb-2 block text-[13px] font-medium text-slate-700"
                          >
                            Full name
                          </label>
                          <input
                            id="settings-full-name"
                            type="text"
                            autoComplete="name"
                            value={fullName}
                            onChange={(event) => {
                              setFullName(event.target.value);
                              setSaved(false);
                              if (errors.name) {
                                setErrors((current) => ({
                                  ...current,
                                  name: undefined,
                                }));
                              }
                            }}
                            className={inputClass(Boolean(errors.name))}
                            aria-invalid={Boolean(errors.name)}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-[12px] text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="settings-email"
                            className="mb-2 block text-[13px] font-medium text-slate-700"
                          >
                            Email address
                          </label>
                          <input
                            id="settings-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => {
                              setEmail(event.target.value);
                              setSaved(false);
                              if (errors.email) {
                                setErrors((current) => ({
                                  ...current,
                                  email: undefined,
                                }));
                              }
                            }}
                            className={inputClass(Boolean(errors.email))}
                            aria-invalid={Boolean(errors.email)}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-[12px] text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                        {saved && !isDirty && (
                          <p
                            className="mr-auto flex items-center gap-1 text-[12px] font-medium text-emerald-600"
                            role="status"
                          >
                            <span
                              className="material-symbols-outlined"
                              style={{ fontSize: 15 }}
                            >
                              check_circle
                            </span>
                            Changes saved
                          </p>
                        )}

                        {isDirty && (
                          <button
                            type="button"
                            onClick={handleDiscard}
                            className="rounded-lg px-3 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                          >
                            Discard
                          </button>
                        )}

                       <button
                             type="submit"
                               disabled={!isDirty}
                               className="rounded-lg bg-dm-primary px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-dm-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dm-primary disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                Save changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Account information — only when values exist */}
                {hasAccountDetails && (
                  <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6">
                    <h2 className="text-[15px] font-semibold text-slate-900">
                      Account information
                    </h2>
                    <p className="mt-1 text-[13px] text-slate-500">
                      Details about your DocuMind account.
                    </p>

                    <dl className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                      {accountType && (
                        <div className="flex items-center justify-between gap-6 py-3">
                          <dt className="text-[13px] text-slate-500">
                            Account type
                          </dt>
                          <dd className="text-[13px] font-medium text-slate-900">
                            {accountType}
                          </dd>
                        </div>
                      )}
                      {formattedCreatedAt && (
                        <div className="flex items-center justify-between gap-6 py-3">
                          <dt className="text-[13px] text-slate-500">
                            Account created
                          </dt>
                          <dd className="text-[13px] font-medium text-slate-900">
                            {formattedCreatedAt}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                  <h2 className="text-[15px] font-semibold text-slate-900">
                    {activeItem.label}
                  </h2>
                  <p className="mt-1 text-[13px] text-slate-500">
                    {activeItem.description}
                  </p>
                </div>

                <div className="px-6 py-10 text-center sm:py-12">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-dm-surface-low text-slate-400">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: 20 }}
                    >
                      {activeItem.icon}
                    </span>
                  </div>
                  <p className="mt-3 text-[13px] font-medium text-slate-700">
                    {'upcomingTitle' in activeItem
                      ? activeItem.upcomingTitle
                      : activeItem.label}
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-[12px] leading-relaxed text-slate-500">
                    {'upcomingBody' in activeItem
                      ? activeItem.upcomingBody
                      : activeItem.description}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </MainLayout>
  );
}

export default Settings;
