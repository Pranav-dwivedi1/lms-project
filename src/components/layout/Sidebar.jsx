import {
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  APP_NAME,
} from "../../utils/constants";

function Sidebar({
  links,
  user,
}) {

  const navigate =
    useNavigate();

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "loggedInUser"
    );

    navigate("/login");

  };

  // USER NAME
  const userName =
    user?.fullName ||
    user?.name ||
    user?.email ||
    "User";

  // USER INITIAL
  const userInitial =
    userName
      ?.charAt(0)
      ?.toUpperCase();

  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-800 bg-slate-950 p-5 text-white lg:block">

      {/* LOGO */}
      <div className="mb-10 flex items-center gap-3">

        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-lg font-bold text-white shadow-lg">

          {APP_NAME
            ?.charAt(0)
            ?.toUpperCase()}

        </div>

        <div>

          <h2 className="text-xl font-bold">

            {APP_NAME}

          </h2>

          <p className="text-sm text-slate-400">

            LMS Platform

          </p>

        </div>

      </div>

      {/* USER CARD */}
      <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="flex items-center gap-4">

          {/* AVATAR */}
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-xl font-bold text-white">

            {userInitial}

          </div>

          {/* USER INFO */}
          <div>

            <h2 className="text-lg font-bold text-white">

              {userName}

            </h2>

            <p className="mt-1 text-sm capitalize text-slate-400">

              {user?.role || "Student"} account

            </p>

          </div>

        </div>

      </div>

      {/* NAVIGATION */}
      <nav className="space-y-2">

        {links.map((link) => (

          <NavLink
            key={link.to}
            to={link.to}
            className={({
              isActive,
            }) =>
              `group flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                isActive

                  ? "bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg"

                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`
            }
          >

            <link.icon
              size={20}
              className="transition-all group-hover:scale-110"
            />

            {link.label}

          </NavLink>

        ))}

      </nav>

      {/* BOTTOM SECTION */}
      <div className="mt-10 border-t border-slate-800 pt-6">

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl bg-red-500 px-4 py-3 font-medium text-white transition-all hover:scale-[1.02] hover:bg-red-600"
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default Sidebar;