import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUploadCloud,
  FiFileText,
  FiX,
} from "react-icons/fi";

function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a document");
      return;
    }

    if (!category) {
      alert("Please select a category");
      return;
    }

    // Backend will be connected here later
    alert("Document uploaded successfully!");

    navigate("/documents");
  };

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-stone-800">
          Upload Document
        </h1>

        <p className="text-stone-500 mt-2">
          Add a new document to your VaultX.
        </p>
      </div>

      {/* Upload Card */}
      <div className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">

        <form onSubmit={handleUpload}>

          {/* File Upload */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-stone-700 mb-2">
              Document
            </label>

            {!file ? (

              <label className="border-2 border-dashed border-stone-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#0F766E] hover:bg-teal-50 transition">

                <FiUploadCloud
                  size={45}
                  className="text-[#0F766E] mb-4"
                />

                <p className="font-medium text-stone-700">
                  Click to upload your document
                </p>

                <p className="text-sm text-stone-500 mt-1">
                  PDF, DOC, DOCX, JPG or PNG
                </p>

                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                />

              </label>

            ) : (

              <div className="border border-stone-300 rounded-xl p-5 flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 bg-teal-50 text-[#0F766E] rounded-lg flex items-center justify-center">
                    <FiFileText size={22} />
                  </div>

                  <div>

                    <p className="font-medium text-stone-800">
                      {file.name}
                    </p>

                    <p className="text-sm text-stone-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-stone-500 hover:text-red-600"
                >
                  <FiX size={22} />
                </button>

              </div>

            )}

          </div>

          {/* Category */}
          <div className="mb-6">

            <label className="block text-sm font-medium text-stone-700 mb-2">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
            >
              <option value="">Select category</option>
              <option value="Identity">Identity</option>
              <option value="Education">Education</option>
              <option value="Medical">Medical</option>
              <option value="Insurance">Insurance</option>
              <option value="Finance">Finance</option>
              <option value="Travel">Travel</option>
              <option value="Certificates">Certificates</option>
              <option value="Others">Others</option>
            </select>

          </div>

          {/* Expiry Date */}
          <div className="mb-8">

            <label className="block text-sm font-medium text-stone-700 mb-2">
              Expiry Date
            </label>

            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
            />

            <p className="text-sm text-stone-500 mt-2">
              Optional — useful for passports, insurance, certificates, etc.
            </p>

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={() => navigate("/documents")}
              className="px-5 py-3 border border-stone-300 rounded-lg text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 bg-[#0F766E] text-white rounded-lg font-medium hover:bg-[#115E59] transition"
            >
              Upload Document
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Upload;