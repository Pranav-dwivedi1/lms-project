import { LogOut, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import Sidebar from "./Sidebar";

function DashboardShell({
  links,
  user,
  children,
}) {

  const { logout } =
    useAuth();

  return (

    <div className="h-screen overflow-hidden bg-slate-50 lg:flex">

      {/* SIDEBAR */}
      <div className="hidden lg:block">

        <div className="fixed left-0 top-0 h-screen w-72 border-r border-slate-200 bg-white">

          <Sidebar
            links={links}
            user={user}
          />

        </div>

      </div>

      {/* CONTENT AREA */}
      <div className="min-w-0 flex-1 lg:ml-72">

        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">

          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">

            <div className="flex items-center gap-3">

              <button
                className="grid h-10 w-10 place-items-center rounded-lg text-slate-600 lg:hidden"
                aria-label="Open navigation"
              >

                <Menu size={21} />

              </button>

              <Link
                to="/"
                className="text-sm font-semibold text-teal-700"
              >

                Public Website

              </Link>

            </div>

            <Button
              variant="ghost"
              onClick={logout}
            >

              <LogOut size={16} />

              Logout

            </Button>

          </div>

        </header>

        {/* SCROLLABLE CONTENT */}
        <main className="animate-page h-[calc(100vh-64px)] overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">

          {children}

        </main>

      </div>

    </div>

  );

}

export default DashboardShell;