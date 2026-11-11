import { useState } from "react";
import { FiUser, FiMail, FiEdit2, FiLock } from "react-icons/fi";

function Profile() {
  const [name, setName] = useState("Yuvika");
  const [email, setEmail] = useState("yuvika@gmail.com");

  const handleSave = (e) => {
    e.preventDefault();
    alert("Profile updated successfully!");
  };

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Manage your account information and preferences.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">

        {/* Profile Header */}
        <div className="flex items-center gap-5 pb-6 border-b">

          <div className="w-20 h-20 rounded-full bg-teal-50 text-[#0F766E] flex items-center justify-center">
            <FiUser size={36} />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {name}
            </h2>

            <p className="text-gray-500">
              VaultX User
            </p>
          </div>

        </div>

        {/* Account Information */}
        <form onSubmit={handleSave} className="mt-8">

          <h3 className="text-lg font-semibold text-gray-800 mb-5">
            Account Information
          </h3>

          {/* Name */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative">

              <FiUser
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
              />

            </div>

          </div>

          {/* Email */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">

              <FiMail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#0F766E]"
              />

            </div>

          </div>

          {/* Password */}
          <div className="mb-8">

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <button
              type="button"
              className="w-full flex items-center justify-between border border-gray-300 rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 transition"
            >
              <span className="flex items-center gap-3">
                <FiLock />
                Change Password
              </span>

              <FiEdit2 className="text-gray-400" />
            </button>

          </div>

          {/* Save */}
          <div className="flex justify-end">

            <button
              type="submit"
              className="bg-[#0F766E] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#115E59] transition"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Profile;