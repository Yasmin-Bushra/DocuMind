const navigationItems = [
  { label: 'Overview', icon: 'home', active: true },
  { label: 'My Documents', icon: 'folder_open', active: false },
  { label: 'Ask AI', icon: 'forum', active: false },
  { label: 'Settings', icon: 'settings', active: false },
];

function Sidebar() {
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
          <span className="text-base font-bold tracking-tight text-slate-900">
            DocuMind
          </span>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="flex gap-1 overflow-x-auto lg:flex-col lg:space-y-0.5 lg:overflow-visible">
          <p className="mb-2 hidden px-2.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase lg:block">
            Workspace
          </p>

          {navigationItems.map((item) => (
            <a
              key={item.label}
              href="#"
              aria-current={item.active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dm-primary/40 ${
                item.active
                  ? 'bg-dm-primary-container font-semibold text-dm-primary'
                  : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {item.icon}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Profile */}
      <div className="hidden items-center gap-2.5 border-t border-slate-200/80 pt-4 lg:flex">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
          CB
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-slate-900">
            Claire Bennett
          </p>
          <p className="truncate text-xs text-slate-500">
            claire@northstar.co
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
