import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

function Header() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const name = user?.name ?? 'Yasmin Bushra';
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  function handleSignOut() {
    signOut();
    navigate('/login', { replace: true });
  }

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-slate-200/80 bg-white/85 px-5 backdrop-blur-md sm:px-8 lg:px-10">
      <div className="flex items-center gap-1.5 text-[13px]">
        <span className="text-slate-400">Workspace</span>
        <span className="text-slate-300">/</span>
        <span className="font-semibold text-slate-900">Overview</span>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4">
        <button
          type="button"
          className="relative flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dm-primary/40"
          aria-label="Notifications"
        >
          <span className="material-symbols-outlined text-[16px]">
            notifications
          </span>

          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        <button
          type="button"
          onClick={handleSignOut}
          aria-label="Sign out"
          title="Sign out"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dm-primary/40"
        >
          <span className="material-symbols-outlined text-[16px]">
            logout
          </span>
        </button>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-[13px] font-medium text-slate-700 sm:inline">
            {name}
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-dm-primary-container text-[12px] font-semibold text-dm-primary ring-2 ring-white shadow-sm">
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
