import { useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  BrainCircuit,
  Settings,
  Truck,
  X,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Agents",
    icon: Users,
    path: "/agents",
  },
  {
    title: "Orders",
    icon: Package,
    path: "/orders",
  },
  {
    title: "Suggestions",
    icon: BrainCircuit,
    path: "/suggestions",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-900/50 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto bg-slate-900 text-white transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:static md:inset-auto md:z-auto md:translate-x-0 md:transition-none md:w-72 md:flex-shrink-0`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5 md:h-20">
          <div className="flex items-center gap-4">
            <Truck className="text-blue-400" size={34} />
            <div>
              <h2 className="font-bold text-lg">Delivery AI</h2>
              <p className="text-xs text-slate-400">Reassignment Engine</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 text-slate-300 transition hover:bg-slate-700 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-5 py-8">
          {menus.map((menu) => {
            const Icon = menu.icon;
            const active = isActive(menu.path);
            return (
              <a
                key={menu.title}
                href={menu.path}
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = menu.path;
                  onClose();
                }}
                className={`w-full flex items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all ${
                  active ? "bg-blue-600 shadow-lg" : "hover:bg-slate-800"
                }`}
              >
                <Icon size={22} />
                <span>{menu.title}</span>
              </a>
            );
          })}
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="rounded-2xl bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Routing Engine</p>
            <h3 className="mt-2 font-bold text-lg text-white">Spring Boot 3</h3>
            <p className="text-xs text-slate-400">AI Enabled</p>
          </div>
        </div>
      </aside>
    </>
  );
}
