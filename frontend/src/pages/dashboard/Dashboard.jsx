import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, formatBytes, formatDate } from "../../lib/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    api("/documents/stats").then(setStats).catch(() => {});
    api("/documents").then((docs) => setRecent(docs.slice(0, 5))).catch(() => {});
  }, []);

  const cards = [
    { label: "Documents", value: stats?.documents ?? 0, color: "text-teal-700" },
    { label: "Favorites", value: stats?.favorites ?? 0, color: "text-amber-500" },
    { label: "Storage Used", value: formatBytes(stats?.storage ?? 0), color: "text-green-600" },
    { label: "Expiring Soon", value: stats?.expiring ?? 0, color: "text-red-600" },
  ];

  return (
    <>
      <div className="flex items-start justify-between mb-10">
        <div>
          <h2 className="text-4xl font-bold text-stone-900">Dashboard</h2>
          <p className="text-stone-500 mt-2">Welcome to VaultX</p>
        </div>
        <Link
          to="/upload"
          className="bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-lg"
        >
          + Upload Document
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-stone-500">{card.label}</p>
            <p className={`text-4xl font-bold mt-3 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm mt-10">
        <h3 className="text-xl font-semibold text-stone-900 px-6 py-5 border-b border-stone-200">
          Recent Documents
        </h3>
        {recent.length === 0 ? (
          <p className="px-6 py-8 text-stone-500">No documents yet. Upload your first one.</p>
        ) : (
          <ul>
            {recent.map((d) => (
              <li key={d.id} className="px-6 py-4 border-b border-stone-100 last:border-b-0">
                <p className="font-semibold text-stone-900">{d.document_name}</p>
                <p className="text-sm text-stone-500">
                  {d.category} • {formatBytes(d.file_size)} • {formatDate(d.created_at)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}