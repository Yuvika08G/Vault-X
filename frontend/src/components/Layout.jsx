import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, Upload, FileText, User, Search, Bell } from "lucide-react";
import { getUser } from "../lib/api";

const links = [
  { to: "/", label: "Dashboard", icon: Home, end: true },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/profile", label: "Profile", icon: User },
];

export default function Layout() {
  const user = getUser();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/documents?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      {/* Top header */}
      <header className="bg-white border-b border-stone-200 px-8 py-5 flex items-center gap-8">
        <h1 className="text-3xl font-bold text-teal-700 shrink-0">VaultX</h1>

        <form onSubmit={submitSearch} className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents..."
            className="w-full border border-stone-300 rounded-lg py-3 pl-12 pr-4 outline-none focus:border-teal-600"
          />
        </form>

        <div className="flex items-center gap-6">
          <button className="relative text-stone-600">
            <Bell size={24} />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-teal-700 text-white flex items-center justify-center">
              <User size={22} />
            </div>
            <div>
              <p className="font-semibold text-stone-900">{user?.name}</p>
              <p className="text-sm text-stone-500">Welcome Back</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-80 bg-slate-900 text-white p-6">
          <h2 className="text-2xl font-bold mb-8 px-2">Menu</h2>
          <nav className="space-y-2">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-4 rounded-lg font-semibold transition ${
                    isActive ? "bg-teal-700" : "hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={22} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Page content */}
        <main className="flex-1 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}