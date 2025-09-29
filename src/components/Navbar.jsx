import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const user = useSelector((state) => state.user.user);
  console.log("the redux user", user);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!user) return null; // Hide navbar if not logged in

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand */}
        <div className="text-2xl font-extrabold tracking-wide text-blue-400">
          Rate<span className="text-white">My</span>Store
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6">
          {user?.payload?.role === "admin" && (
            <>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/dashboard/admin"
              >
                Dashboard
              </Link>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/add-users"
              >
                Add User
              </Link>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/add-stores"
              >
                Add Store
              </Link>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/update-password"
              >
                updatepassword
              </Link>
            </>
          )}

          {user?.payload?.role === "normal_user" && (
            <>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/dashboard/user"
              >
                Dashboard
              </Link>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/update-password"
              >
                updatepassword
              </Link>
            </>
          )}

          {user?.payload?.role === "store_owner" && (
            <>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/dashboard/owner"
              >
                Dashboard
              </Link>
              <Link
                className="hover:text-blue-400 font-semibold transition-colors"
                to="/update-password"
              >
                updatepassword
              </Link>
            </>
          )}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold transition shadow-md"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
