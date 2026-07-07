import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div className="relative w-full max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />

        <input
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none focus:border-orange-500"
          placeholder="Szukaj..."
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative rounded-xl p-3 hover:bg-slate-100">
          <Bell size={22} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="font-semibold text-slate-900">
              norbicarter
            </div>

            <div className="text-sm text-slate-500">
              1 konto Allegro
            </div>
          </div>

          <UserCircle2
            className="text-slate-600"
            size={42}
          />
        </div>
      </div>
    </header>
  );
}