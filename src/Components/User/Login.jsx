import React, { useState } from "react";
import { loginUser } from "../Services/User/userService";
import { NavLink, useNavigate } from "react-router-dom";
function Login() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const logindata = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert("fill the email");
    }
    if (!password.trim()) {
      alert("fill the password");
    }
    console.log("email", email);
    console.log("password", password);
    try {
      const data = await loginUser({
        email,
        password,
      });
      console.log("response", data);
      alert("user login successfully");
      navigate("/Sidebar_users");
      setemail("");
      setPassword("");
    } catch (error) {
      console.error("Signup Error:", error);
      alert(error.message);
    }
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="w-full max-w-md p-8 shadow-2xl">
          <form
            className="w-full space-y-4"
            autoComplete="off"
            onSubmit={logindata}
          >
            {/* Icon and Header Section - Fixed */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 20a6 6 0 0 0-12 0"></path>
                  <circle cx="12" cy="10" r="4"></circle>
                </svg>
              </div>

              <h1 className="text-2xl tracking-tight font-semibold text-slate-900 mb-1">
                LOG In
              </h1>
              <p className="text-base text-slate-500 mb-8 text-center">
                Sign in to access your inventory dashboard
              </p>
            </div>

            {/* Email */}
            <div className="relative w-full">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
                placeholder=" "
                required
                autoComplete="off"
                className="peer block w-full px-7 pt-3 pb-2 text-sm text-slate-900 bg-transparent border border-slate-400 rounded-sm focus:outline-none focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400 transition-colors"
              />
              <label
                htmlFor="email"
                className="absolute left-3 bg-white px-1 text-slate-700 pointer-events-none transition-all duration-200 top-1/2 -translate-y-1/2 text-md peer-focus:top-1 peer-focus:-translate-y-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:-translate-y-3 peer-[&:not(:placeholder-shown)]:text-sm peer-[&:not(:placeholder-shown)]:text-slate-700"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
            </div>

            {/* Password */}
            <div className="relative w-full">
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder=" "
                required
                className="peer block w-full px-7 pr-10 pt-3 pb-2 text-sm text-slate-900 bg-transparent border border-slate-400 rounded-sm focus:outline-none focus:ring-1 focus:ring-indigo-400 focus:border-indigo-400 transition-colors"
              />
              <label
                htmlFor="password"
                className="absolute left-3 bg-white px-1 text-slate-700 pointer-events-none transition-all duration-200 top-1/2 -translate-y-1/2 text-md peer-focus:top-1 peer-focus:-translate-y-3 peer-focus:text-sm peer-focus:text-indigo-400 peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:-translate-y-3 peer-[&:not(:placeholder-shown)]:text-sm peer-[&:not(:placeholder-shown)]:text-slate-700"
              >
                Password <span className="text-red-500">*</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-4 w-full cursor-pointer bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold tracking-wide py-3.5 rounded shadow-sm flex items-center justify-center transition-colors duration-200"
            >
              LOG IN
            </button>

            {/* Already have an account */}
            <p className="mt-6 text-sm text-slate-600 text-center">
              Dont have an account?{" "}
              <NavLink
                to="/"
                href="#"
                className="text-slate-900 font-medium hover:underline"
              >
                signup
              </NavLink>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
