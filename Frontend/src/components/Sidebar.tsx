
import { NavLink } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

const navigationItems = [
  { label: 'Overview', icon: 'home', path: '/dashboard' },
  { label: 'My Documents', icon: 'folder_open', path: '/documents' },
   { label: 'Ask DocuMind', icon: 'auto_awesome', path: '/ask-ai' },
   { label: 'Settings', icon: 'settings', path: '/settings' },
];

function Sidebar() {
  const { user } = useAuth();
  const name = user?.name ?? 'Yasmin Bushra';
  const email = user?.email ?? 'yasmin@gmail.com';
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <aside className="flex flex-col border-b border-slate-200/80 bg-white px-4 py-3.5 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:justify-between lg:border-b-0 lg:border-r lg:px-4 lg:py-5">
      <div className="flex flex-col gap-3 lg:gap-0">
        {/* Brand */}
        <div className="flex items-center gap-2.5 lg:mb-8">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-dm-primary text-dm-on-primary shadow-sm shadow-dm-primary/25">
            <span className="material-symbols-outlined text-[17px]">
              description
            </span>
          </div>
          <span className="text-[16px] font-bold tracking-tight text-slate-900">
            DocuMind
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="grid grid-cols-2 gap-1 lg:flex lg:flex-col lg:space-y-0.5"
        >
          <p className="mb-2 hidden px-2.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase lg:block">
            Workspace
          </p>

          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dm-primary/40 ${
                  isActive
                    ? 'relative bg-dm-primary-container font-semibold text-dm-primary lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-4 lg:before:w-[3px] lg:before:-translate-y-1/2 lg:before:rounded-full lg:before:bg-dm-primary'
                    : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <span className="material-symbols-outlined text-[16px]">
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Profile */}
      <div className="hidden items-center gap-2.5 border-t border-slate-200/80 pt-4 lg:flex">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12px] font-semibold text-slate-700">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-slate-900">
            {name}
          </p>
          <p className="truncate text-[12px] text-slate-500">{email}</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
