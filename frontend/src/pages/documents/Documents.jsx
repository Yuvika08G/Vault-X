import { Link, useNavigate } from "react-router-dom";
import {
  FiFileText,
  FiStar,
  FiDownload,
  FiTrash2,
} from "react-icons/fi";

const documents = [
  {
    id: 1,
    title: "Passport.pdf",
    category: "Identity",
    size: "2.4 MB",
    date: "12 Aug 2026",
    favorite: true,
  },
  {
    id: 2,
    title: "Resume.pdf",
    category: "Education",
    size: "850 KB",
    date: "10 Aug 2026",
    favorite: false,
  },
  {
    id: 3,
    title: "Medical_Report.pdf",
    category: "Medical",
    size: "1.8 MB",
    date: "05 Aug 2026",
    favorite: true,
  },
  {
    id: 4,
    title: "Insurance.pdf",
    category: "Insurance",
    size: "3.2 MB",
    date: "01 Aug 2026",
    favorite: false,
  },
];

function Documents() {
  const navigate = useNavigate();

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            My Documents
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your important documents in one place.
          </p>
        </div>

        <button
          onClick={() => navigate("/upload")}
          className="bg-[#0F766E] text-white px-5 py-3 rounded-lg hover:bg-[#115E59] transition"
        >
          + Upload Document
        </button>

      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">

        <div className="flex flex-col lg:flex-row gap-4">

          <input
            type="text"
            placeholder="Search documents..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
          />

          <select
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
          >
            <option>All Categories</option>
            <option>Identity</option>
            <option>Education</option>
            <option>Medical</option>
            <option>Insurance</option>
            <option>Finance</option>
            <option>Travel</option>
            <option>Certificates</option>
            <option>Others</option>
          </select>

        </div>

      </div>

      {/* Document List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        {/* List Header */}
        <div className="px-6 py-5 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            All Documents
          </h2>
        </div>

        {/* Documents */}
        {documents.map((document) => (
          <div
            key={document.id}
            className="flex items-center justify-between px-6 py-5 border-b last:border-none hover:bg-slate-50 transition"
          >

            {/* Document Info */}
            <Link
              to={`/documents/${document.id}`}
              className="flex items-center gap-4 flex-1"
            >

              <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-lg flex items-center justify-center">
                <FiFileText size={22} />
              </div>

              <div>

                <h3 className="font-semibold text-gray-800 hover:text-[#0F766E]">
                  {document.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {document.category} • {document.size} • {document.date}
                </p>

              </div>

            </Link>

            {/* Actions */}
            <div className="flex items-center gap-4">

              {/* Favorite */}
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="text-yellow-500 hover:text-yellow-600"
                title="Favorite"
              >
                <FiStar
                  size={20}
                  fill={document.favorite ? "currentColor" : "none"}
                />
              </button>

              {/* Download */}
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-500 hover:text-[#0F766E]"
                title="Download"
              >
                <FiDownload size={20} />
              </button>

              {/* Delete */}
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="text-gray-500 hover:text-red-600"
                title="Delete"
              >
                <FiTrash2 size={20} />
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Documents;