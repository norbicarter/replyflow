import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div className="text-2xl font-black text-slate-900">
          Market<span className="text-orange-500">Help</span>
        </div>

        <nav className="hidden gap-10 md:flex">
          <a href="#" className="font-medium text-slate-600 hover:text-black">
            Funkcje
          </a>

          <a href="#" className="font-medium text-slate-600 hover:text-black">
            FAQ
          </a>

          <a href="#" className="font-medium text-slate-600 hover:text-black">
            Kontakt
          </a>

          <button className="rounded-lg border border-slate-300 px-5 py-2">
            Zaloguj
          </button>
        </nav>

        <button className="md:hidden">
          <Menu />
        </button>
      </div>
    </header>
  );
}