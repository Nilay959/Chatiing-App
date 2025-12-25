import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { isAuth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-lightBg dark:bg-darkBg border-b border-zinc-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-lg font-semibold">
          <span className="text-mongoGreen">Mongo</span>Chat
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-5 text-sm font-medium">

          {isAuth ? (
            <>
              {/* HOME */}
              <Link
                to="/"
                className="text-zinc-700 dark:text-zinc-300 hover:text-mongoGreen transition"
              >
                Home
              </Link>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* LOGIN */}
              <Link
                to="/login"
                className="
                  px-4 py-2 rounded-md
                  bg-mongoGreen text-black font-semibold
                  border border-black
                  transition-[border-radius] duration-300
                  hover:rounded-full
                "
              >
                Login
              </Link>

              {/* REGISTER */}
              <Link
                to="/"
                className="
                  px-4 py-2 rounded-md
                  bg-mongoGreen text-black font-semibold
                  border border-black
                  transition-[border-radius] duration-300
                  hover:rounded-full
                "
              >
                Home
              </Link>
            </>
          )}

          {/* THEME TOGGLE — ALWAYS LAST */}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
