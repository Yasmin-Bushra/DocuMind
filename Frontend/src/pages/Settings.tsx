
import MainLayout from '../components/MainLayout';

function Settings() {
  return (
    <MainLayout>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
        <div className="mb-7">
          <h1 className="text-[19px] font-semibold tracking-tight text-slate-900 sm:text-[22px]">
            Settings
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Manage your account and application preferences.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[200px_1fr]">

          {/* Settings navigation */}
          <nav className="flex gap-2 overflow-x-auto lg:flex-col">
            {[
              { label: 'Profile', icon: 'person' },
              { label: 'Account & Security', icon: 'lock' },
              { label: 'Preferences', icon: 'tune' },
              { label: 'Notifications', icon: 'notifications' },
              { label: 'Storage', icon: 'database' },
            ].map((item, index) => (
              <button
                key={item.label}
                type="button"
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${
                  index === 0
                    ? 'bg-dm-primary-container/50 font-medium text-dm-primary'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Profile section */}
          <section className="min-w-0">
            <div className="mb-5">
              <h2 className="text-[15px] font-semibold text-slate-900">
                Profile information
              </h2>
              <p className="mt-1 text-[12px] text-slate-500">
                Update your personal information and how it appears in DocuMind.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-dm-primary-container text-dm-primary">
                  <span className="material-symbols-outlined text-2xl">
                    person
                  </span>
                </div>

                <div>
                  <p className="text-[13px] font-semibold text-slate-800">
                    Profile picture
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Your profile picture will appear across DocuMind.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[12px] font-medium text-slate-700">
                    Full name
                  </label>
                  <input
                    type="text"
                    defaultValue="Yasmin"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] text-slate-700 outline-none focus:border-dm-primary/40 focus:ring-2 focus:ring-dm-primary/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[12px] font-medium text-slate-700">
                    Email address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[13px] text-slate-700 outline-none focus:border-dm-primary/40 focus:ring-2 focus:ring-dm-primary/10"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
                <button
                  type="button"
                  className="rounded-lg bg-dm-primary px-4 py-2.5 text-[12px] font-medium text-white transition hover:bg-dm-primary/90"
                >
                  Save changes
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </MainLayout>
  );
}

export default Settings;
