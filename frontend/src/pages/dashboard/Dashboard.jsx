import StatCard from "../../components/dashboard/StatCard";

function Dashboard() {
  return (
    <div>

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome to VaultX
          </p>

        </div>

        <button className="bg-[#0F766E] text-white px-5 py-3 rounded-lg hover:bg-[#115E59] transition">
          + Upload Document
        </button>

      </div>

      <div className="grid grid-cols-4 gap-6 mt-10">

        <StatCard
          title="Documents"
          value="24"
          color="text-[#0F766E]"
        />

        <StatCard
          title="Favorites"
          value="6"
          color="text-yellow-500"
        />

        <StatCard
          title="Storage Used"
          value="2.1 GB"
          color="text-green-600"
        />

        <StatCard
          title="Expiring Soon"
          value="3"
          color="text-red-500"
        />

      </div>

    </div>
  );
}

export default Dashboard;