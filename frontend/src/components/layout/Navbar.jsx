import {
  Bell,
  Search,
  UserCircle2,
  Menu,
} from "lucide-react";

export default function Navbar({
  searchValue,
  onSearchChange,
  notificationCount = 0,
  onToggleSidebar,
}) {
  return (
    <header className="bg-white shadow-sm border-b px-4 py-4 md:px-8 md:py-5">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100 md:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="hidden md:flex md:flex-1">
          <div className="relative w-full">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search agents, orders, suggestions"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-slate-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="relative">
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100">
              <Bell size={20} />
            </button>
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-600 px-1.5 text-[11px] font-semibold text-white">
                {notificationCount}
              </span>
            )}
          </div>

          <div className="hidden items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 md:flex">
            <UserCircle2 size={36} className="text-slate-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Operations Admin</p>
              <p className="text-xs text-slate-500">Delivery Control</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}