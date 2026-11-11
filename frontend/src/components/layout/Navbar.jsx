import { FiBell, FiSearch, FiUser } from "react-icons/fi";

function Navbar() {
  return (
    <header className="h-20 bg-white shadow-sm border-b px-8 flex items-center justify-between">

      {/* Left */}
      <h1 className="text-3xl font-bold text-blue-600">
        VaultX
      </h1>

      {/* Search */}
      <div className="relative w-96">

        <FiSearch
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search documents..."
          className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="relative">

          <FiBell size={23} />

          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>

        </button>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white">
            <FiUser size={20} />
          </div>

          <div>
            <p className="font-semibold">
              Yuvika
            </p>

            <p className="text-sm text-gray-500">
              Welcome Back
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;