import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { api, clearUser, getUser, saveUser } from "../../lib/api";

export default function Profile() {
  const navigate = useNavigate();
  const user = getUser();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const data = await api("/auth/profile", {
        method: "PUT",
        body: { name, password: password || undefined },
      });
      saveUser(data.user);
      setPassword("");
      setMessage("Profile updated");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    clearUser();
    navigate("/login");
  };

  return (
    <>
      <h2 className="text-4xl font-bold text-stone-900">Profile</h2>
      <p className="text-stone-500 mt-2 mb-8">Manage your account details.</p>

      <div className="bg-white rounded-xl shadow-sm p-8 max-w-3xl">
        <div className="flex items-center gap-5 pb-8 mb-8 border-b border-stone-200">
          <div className="w-20 h-20 rounded-full bg-teal-700 text-white flex items-center justify-center">
            <User size={36} />
          </div>
          <div className="flex-1">
            <p className="text-2xl font-bold text-stone-900">{user?.name}</p>
            <p className="text-stone-500">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="border border-stone-300 text-stone-700 px-5 py-2 rounded-lg hover:bg-stone-50"
          >
            Logout
          </button>
        </div>

        {message && <p className="mb-4 text-green-600 text-sm">{message}</p>}
        {error && <p className="mb-4 text-red-600 text-sm">{error}</p>}

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              New Password <span className="text-stone-400">(leave blank to keep current)</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-stone-300 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </>
  );
}