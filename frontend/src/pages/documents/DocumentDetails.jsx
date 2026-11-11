import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiFileText,
  FiDownload,
  FiEdit,
  FiShare2,
  FiStar,
  FiTrash2,
} from "react-icons/fi";

const documents = [
  {
    id: 1,
    title: "Passport.pdf",
    category: "Identity",
    size: "2.4 MB",
    date: "12 Aug 2026",
    type: "PDF Document",
    expiry: "10 Apr 2035",
    favorite: true,
  },
  {
    id: 2,
    title: "Resume.pdf",
    category: "Education",
    size: "850 KB",
    date: "10 Aug 2026",
    type: "PDF Document",
    expiry: "—",
    favorite: false,
  },
  {
    id: 3,
    title: "Medical_Report.pdf",
    category: "Medical",
    size: "1.8 MB",
    date: "05 Aug 2026",
    type: "PDF Document",
    expiry: "—",
    favorite: true,
  },
  {
    id: 4,
    title: "Insurance.pdf",
    category: "Insurance",
    size: "3.2 MB",
    date: "01 Aug 2026",
    type: "PDF Document",
    expiry: "01 Aug 2027",
    favorite: false,
  },
];

function DocumentDetails() {
  const { id } = useParams();

  const document = documents.find(
    (item) => item.id === Number(id)
  );

  if (!document) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Document not found
        </h1>

        <Link
          to="/documents"
          className="text-[#0F766E] mt-4 inline-block hover:text-[#115E59]"
        >
          ← Back to Documents
        </Link>
      </div>
    );
  }

  return (
    <div>

      {/* Back */}
      <Link
        to="/documents"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#0F766E] mb-5"
      >
        <FiArrowLeft />
        Back to Documents
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Document Details
          </h1>

          <p className="text-gray-500 mt-1">
            View and manage your document.
          </p>
        </div>

        <div className="flex gap-3">

          <button
            type="button"
            className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
          >
            <FiEdit />
            Edit
          </button>

          <button
            type="button"
            className="flex items-center gap-2 bg-[#0F766E] text-white px-4 py-2 rounded-lg hover:bg-[#115E59] transition"
          >
            <FiShare2 />
            Share
          </button>

        </div>

      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Preview */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">

          <div className="h-[340px] bg-slate-100 rounded-xl flex flex-col items-center justify-center">

            <div className="w-20 h-20 bg-teal-50 text-[#0F766E] rounded-xl flex items-center justify-center mb-4">
              <FiFileText size={38} />
            </div>

            <h2 className="font-semibold text-lg text-gray-800">
              {document.title}
            </h2>

            <p className="text-gray-500 mt-1">
              PDF Preview
            </p>

            <button
              type="button"
              className="flex items-center gap-2 mt-5 bg-[#0F766E] text-white px-5 py-3 rounded-lg hover:bg-[#115E59] transition"
            >
              <FiDownload />
              Download Document
            </button>

          </div>

        </div>

        {/* Information */}
        <div className="bg-white rounded-xl shadow-sm p-6">

          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            Document Information
          </h2>

          <div className="space-y-5">

            <div>
              <p className="text-sm text-gray-500">
                File Name
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.title}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Category
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.category}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                File Size
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.size}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                File Type
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.type}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Uploaded
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.date}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Expiry Date
              </p>

              <p className="font-medium text-gray-800 mt-1">
                {document.expiry}
              </p>
            </div>

          </div>

          {/* Actions */}
          <div className="border-t mt-6 pt-5 space-y-3">

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-50 transition"
            >
              <FiStar
                className={document.favorite ? "text-yellow-500" : ""}
                fill={document.favorite ? "currentColor" : "none"}
              />

              {document.favorite
                ? "Remove from Favorites"
                : "Add to Favorites"}
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 py-2.5 rounded-lg hover:bg-red-50 transition"
            >
              <FiTrash2 />
              Delete Document
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DocumentDetails;