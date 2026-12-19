import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FileText, Star, Download, Trash2 } from "lucide-react";
import { api, CATEGORIES, downloadDocument, formatBytes, formatDate } from "../../lib/api";

export default function Documents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [category, setCategory] = useState("All");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    const qs = new URLSearchParams();
    if (search) qs.set("search", search);
    if (category !== "All") qs.set("category", category);

    setLoading(true);
    api(`/documents?${qs.toString()}`)
      .then((data) => {
        setDocs(data);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchParams(value ? { search: value } : {}, { replace: true });
  };

  const toggleFavorite = async (doc) => {
    await api(`/documents/${doc.id}/favorite`, { method: "PATCH" });
    load();
  };

  const removeDocument = async (doc) => {
    if (!window.confirm(`Delete "${doc.document_name}"?`)) return;
    await api(`/documents/${doc.id}`, { method: "DELETE" });
    load();
  };

  const download = (doc) => {
    downloadDocument(doc).catch((err) => alert(err.message));
  };

  return (
    <>
      <h2 className="text-4xl font-bold text-stone-900">My Documents</h2>
      <p className="text-stone-500 mt-2 mb-8">Manage all your important documents in one place.</p>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex gap-4">
        <input
          value={search}
          onChange={handleSearch}
          placeholder="Search documents..."
          className="flex-1 border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-stone-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-teal-600"
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold text-stone-900 px-6 py-5 border-b border-stone-200">
          All Documents
        </h3>

        {error && <p className="px-6 py-6 text-red-600">{error}</p>}

        {!error && loading && <p className="px-6 py-6 text-stone-500">Loading...</p>}

        {!loading && !error && docs.length === 0 && (
          <p className="px-6 py-8 text-stone-500">No documents found.</p>
        )}

        <ul>
          {docs.map((d) => (
            <li
              key={d.id}
              className="flex items-center gap-5 px-6 py-5 border-b border-stone-100 last:border-b-0"
            >
              <div className="w-12 h-12 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <FileText size={22} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-stone-900 truncate">{d.document_name}</p>
                <p className="text-sm text-stone-500">
                  {d.category} • {formatBytes(d.file_size)} • {formatDate(d.created_at)}
                  {d.expiry_date && <> • Expires {formatDate(d.expiry_date)}</>}
                </p>
              </div>

              <button
                onClick={() => toggleFavorite(d)}
                title={d.is_favorite ? "Remove from favorites" : "Add to favorites"}
                className="p-2 text-amber-500 hover:bg-amber-50 rounded-lg"
              >
                <Star size={20} fill={d.is_favorite ? "currentColor" : "none"} />
              </button>
              <button
                onClick={() => download(d)}
                title="Download"
                className="p-2 text-teal-700 hover:bg-teal-50 rounded-lg"
              >
                <Download size={20} />
              </button>
              <button
                onClick={() => removeDocument(d)}
                title="Delete"
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 size={20} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}