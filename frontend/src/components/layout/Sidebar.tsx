import {
  LayoutDashboard,
  MessageSquare,
  ShieldAlert,
  History,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const items = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
  { icon: MessageSquare, label: "Wiadomości", to: "/messages" },
  { icon: ShieldAlert, label: "Dyskusje", to: "/discussions" },
  { icon: History, label: "Historia", to: "/history" },
  { icon: User, label: "Konta Allegro", to: "/accounts" },
  { icon: Settings, label: "Ustawienia", to: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-72 flex-col border-r border-slate-200 bg-white p-6">
      <div className="text-3xl font-black">
        Market<span className="text-orange-500">Help</span>
      </div>

      <nav className="mt-10 flex-1 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                }`
              }
            >
              <Icon size={20} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:text-red-500">
        <LogOut size={20} />
        Wyloguj
      </button>
    </aside>
  );
}