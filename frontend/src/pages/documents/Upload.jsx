import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload as UploadIcon } from "lucide-react";
import { api, CATEGORIES } from "../../lib/api";

export default function Upload() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
  const [expiry, setExpiry] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError("Please choose a file");

    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category || "Other");
    if (expiry) formData.append("expiry_date", expiry);

    try {
      await api("/documents", { method: "POST", body: formData });
      navigate("/documents");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-4xl font-bold text-stone-900">Upload Document</h2>
      <p className="text-stone-500 mt-2 mb-8">Add a new document to your VaultX.</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">
        {error && <p className="mb-4 text-red-600 text-sm">{error}</p>}

        <label className="block text-sm font-medium text-stone-700 mb-2">Document</label>
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-teal-300 rounded-xl py-14 cursor-pointer hover:bg-teal-50/40">
          <UploadIcon size={40} className="text-teal-700 mb-4" />
          <span className="font-semibold text-stone-800">
            {file ? file.name : "Click to upload your document"}
          </span>
          <span className="text-stone-500 text-sm mt-1">PDF, DOC, DOCX, JPG or PNG (max 10 MB)</span>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
        </label>

        <div className="mt-6">
          <label className="block text-sm font-medium text-stone-700 mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-teal-600 bg-white"
          >
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-stone-700 mb-2">Expiry Date</label>
          <input
            type="date"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
          />
          <p className="text-sm text-stone-500 mt-2">
            Optional — useful for passports, insurance, certificates, etc.
          </p>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border border-stone-300 text-stone-700 px-6 py-3 rounded-lg hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-lg disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Upload Document"}
          </button>
        </div>
      </form>
    </>
  );
}