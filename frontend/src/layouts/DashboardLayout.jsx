import { Outlet } from "react-router-dom";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";
import Sidebar from "../components/layout/Sidebar";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-stone-50">

      {/* Top Header */}
      <header className="h-24 bg-white border-b border-stone-200 flex items-center px-8">

        {/* Logo */}
        <div className="w-64">
          <h1 className="text-4xl font-bold text-[#0F766E]">
            VaultX
          </h1>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl">

          <div className="relative">

            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search documents..."
              className="w-full border border-stone-300 rounded-lg pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-[#0F766E]"
            />

          </div>

        </div>

        {/* Right Section */}
        <div className="ml-auto flex items-center gap-6">

          {/* Notification */}
          <button className="relative text-stone-600 hover:text-[#0F766E] transition">

            <FiBell size={24} />

            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white">
            </span>

          </button>

          {/* Profile */}
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-full bg-[#0F766E] text-white flex items-center justify-center">
              <FiUser size={22} />
            </div>

            <div>
              <p className="font-semibold text-stone-800">
                Yuvika
              </p>

              <p className="text-sm text-stone-500">
                Welcome Back
              </p>
            </div>

          </div>

        </div>

      </header>

      {/* Main Area */}
      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-10">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;