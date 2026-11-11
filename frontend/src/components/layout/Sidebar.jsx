import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiUpload,
  FiFileText,
  FiUser,
} from "react-icons/fi";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: FiHome,
    },
    {
      name: "Upload",
      path: "/upload",
      icon: FiUpload,
    },
    {
      name: "Documents",
      path: "/documents",
      icon: FiFileText,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: FiUser,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white px-4 py-6">

      <h2 className="text-2xl font-bold px-4 mb-8">
        Menu
      </h2>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-[#0F766E] text-white"
                    : "text-white hover:bg-teal-900 hover:text-white"
                }`
              }
            >
              <Icon size={21} />

              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}

      </nav>

    </aside>
  );
}

export default Sidebar;