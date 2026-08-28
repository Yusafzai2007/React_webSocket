import React, { useEffect, useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom"; // useNavigate import karo
import {
  current_login_user,
  get_Users,
  logoutUser,
} from "../Services/User/userService"; // logoutUser import karo

const Sidebar_users = () => {
  const navigate = useNavigate(); // navigate hook initialize karo

  useEffect(() => {
    getUsersdata();
    currentuserdata();
  }, []);

  const [Userdata, setUserdata] = useState([]);
  const [CURRENTDATA, setcurrentUserdata] = useState({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  async function getUsersdata() {
    try {
      const data = await get_Users();
      console.log("API DATA:", data);
      console.log("Is Array:", Array.isArray(data));
      setUserdata(data.data);
    } catch (error) {
      console.log("failed data", error);
    }
  }

  async function currentuserdata() {
    try {
      const data = await current_login_user();
      setcurrentUserdata(data.data);
    } catch (error) {
      console.log("current user", error);
    }
  }

  // Logout function
  const handleLogout = async () => {
    try {
      const result = await logoutUser();
      console.log("Logout successful:", result);

      // Redirect to login page
      navigate("/login"); // ya "/" agar login page root hai

      // Agar chaho toh page refresh bhi kar sakte ho
      // window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Logout failed. Please try again.");
    }
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="flex h-screen bg-[#0B141A] relative">
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg transition-all duration-300"
        aria-label="Toggle menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isMobileMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Sidebar - Responsive */}
      <aside
        className={`
          h-full w-72 bg-[#0B141A] 
          border-r border-slate-700 flex flex-col shadow-2xl
          transition-all duration-300 ease-in-out
          fixed lg:relative z-40
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          ${isMobileMenuOpen ? "lg:translate-x-0" : ""}
        `}
      >
        {/* Header */}
        <div className="px-5 pt-6 pb-4 flex items-center justify-between border-b border-slate-700/50">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-500 bg-clip-text text-transparent">
            Messages
          </h1>
          <button className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-md hover:shadow-lg transition-all duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="px-3 sm:px-5 mt-5">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-slate-800/70 backdrop-blur-sm text-slate-200 placeholder:text-slate-400 rounded-xl pl-10 pr-4 py-2.5 sm:py-3 outline-none ring-1 ring-slate-700 focus:ring-2 focus:ring-cyan-400/80 transition-all duration-300 shadow-md text-sm sm:text-base"
            />
          </div>
        </div>

        {/* User List */}
        <div className="flex-1 overflow-y-auto px-2 sm:px-3 mt-5 space-y-2 pb-3 scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600">
          {Userdata.map((user) => (
            <Link
              key={user.id}
              to={`/Sidebar_users/users_mess/${user._id}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl hover:bg-slate-800/70 hover:shadow-md cursor-pointer transition-all duration-300 group border border-transparent hover:border-slate-700/50"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={user.userImg}
                  alt={user.userName}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-slate-700 group-hover:ring-cyan-500/50 transition-all duration-300"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full ring-2 ring-slate-900"></span>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <p className="text-gray-200 font-medium truncate text-sm sm:text-base">
                  {user.userName}
                </p>
                <p className="text-cyan-400 text-xs sm:text-sm font-medium truncate">
                  {user.status}
                </p>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Admin User - Updated with Logout Button */}
        <div className="p-3 sm:p-4 border-t border-slate-700 flex items-center justify-between bg-slate-800/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <img
                src={CURRENTDATA?.userImg}
                alt="Admin User"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-slate-700"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-500 rounded-full ring-1 ring-slate-900"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate text-sm sm:text-base">
                {CURRENTDATA?.userName}
              </p>
              <p className="text-xs text-cyan-400 font-medium">Online</p>
            </div>
          </div>

          {/* Logout Button - Yahan change kiya hai */}
          <button
            onClick={handleLogout} // Logout function attach kiya
            className="text-slate-400 hover:text-cyan-400 p-1.5 sm:p-2 rounded-lg hover:bg-slate-700/50 transition-all duration-300 flex-shrink-0"
            title="Logout" // Tooltip for better UX
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar_users;
