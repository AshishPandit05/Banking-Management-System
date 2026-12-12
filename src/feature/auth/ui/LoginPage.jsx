import { useState } from "react";
import { useNavigate } from "react-router";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#eeeeee] flex items-center justify-center p-4 md:p-8 overflow-x-hidden">
      <div className="w-full max-w-264 min-h-165 bg-white rounded-[22px] p-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* LEFT SECTION */}
        <div className="relative min-h-137.5 lg:min-h-0 rounded-2xl overflow-hidden bg-linear-to-br from-[#0878f9] via-[#159df5] to-[#0078ed] p-6 md:p-8">
          {/* Header */}
          <div className="flex justify-between items-center text-white">
            <h2 className="text-xl font-bold tracking-tight">
              Banking Management System
            </h2>

            <button className="flex items-center gap-3 text-xs">
              Back to website
              <span className="border border-white/60 rounded-full w-7 h-7 flex items-center justify-center text-lg">
                ›
              </span>
            </button>
          </div>

          {/* Revenue Card */}
          <div className="absolute top-[33%] left-[10%] w-[80%] bg-white rounded-xl p-5 shadow-xl z-10">
            <div className="flex justify-between text-sm text-gray-700">
              <span>Revenue Trend</span>
              <span>•••</span>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-4">
              <div className="flex justify-end gap-4 text-[10px] text-gray-500 mb-3">
                <span>🔵 2021</span>
                <span>🔵 2020</span>
                <span>🔵 2019</span>
              </div>

              <svg viewBox="0 0 400 150" className="w-full">
                {[25, 65, 105, 145].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="400"
                    y2={y}
                    stroke="#eeeeee"
                    strokeWidth="1"
                  />
                ))}

                <path
                  d="M0 85 C30 75 35 88 65 82 S100 88 130 77 S165 85 195 65 S230 83 260 60 S300 66 330 55 S370 60 400 35"
                  fill="none"
                  stroke="#0787f9"
                  strokeWidth="2"
                />

                <path
                  d="M0 115 C30 110 45 118 75 110 S120 118 150 105 S200 118 230 105 S270 110 300 100 S360 108 400 90"
                  fill="none"
                  stroke="#54c9ff"
                  strokeWidth="2"
                />

                <path
                  d="M0 145 C30 125 40 140 75 130 S110 140 145 120 S180 115 210 125 S250 95 280 110 S330 120 355 100 S380 95 400 80"
                  fill="none"
                  stroke="#086acb"
                  strokeWidth="2"
                />
              </svg>

              <div className="flex justify-between text-[10px] text-gray-500 mt-2">
                <span>Jan</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
                <span>Dec</span>
              </div>
            </div>
          </div>

          {/* Total Customers Card */}
          <div className="absolute top-[19%] right-[4%] w-[47%] bg-white rounded-xl p-4 shadow-xl z-20">
            <div className="flex justify-between text-xs text-gray-700">
              <span>Total customers</span>
              <span>⋮</span>
            </div>

            <h2 className="text-2xl font-bold mt-4 text-gray-900">2,420</h2>

            <div className="flex items-center gap-1 mt-2 text-[11px]">
              <span className="text-green-500 font-bold">↑ 40%</span>
              <span className="text-gray-500">vs last month</span>
            </div>

            <svg viewBox="0 0 90 35" className="w-20 absolute bottom-4 right-3">
              <path
                d="M0 30 C15 25 20 5 35 15 S55 30 68 12 S82 2 90 0"
                fill="none"
                stroke="#10c981"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          {/* Members Card */}
          <div className="absolute bottom-[8%] left-[3%] w-[47%] bg-white rounded-xl p-4 shadow-xl z-20">
            <div className="flex justify-between text-xs text-gray-700">
              <span>Members</span>
              <span>⋮</span>
            </div>

            <h2 className="text-2xl font-bold mt-5 text-gray-900">1,210</h2>

            <div className="flex items-center gap-1 mt-2 text-[11px]">
              <span className="text-red-500 font-bold">↓ 10%</span>
              <span className="text-gray-500">vs last month</span>
            </div>

            <svg viewBox="0 0 90 35" className="w-20 absolute bottom-4 right-3">
              <path
                d="M0 0 C15 0 15 30 35 22 S60 20 90 34"
                fill="none"
                stroke="#ff5b51"
                strokeWidth="1.8"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col justify-center px-4 md:px-6 lg:px-7 py-8 lg:py-6">
          {/* Heading */}
          <h1 className="text-3xl font-bold text-black mb-10">Welcome Back</h1>

          <p className="text-sm text-gray-500 -mt-7 mb-8">
            Please enter your details to sign in.
          </p>

          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="brooklyn@example.com"
                className="w-full h-11.25 bg-[#f7f7f7] rounded-lg px-3 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs text-gray-700">Password</label>

                <a href="#" className="text-xs text-blue-500 font-medium">
                  Forgot password?
                </a>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full h-11.25 bg-[#f7f7f7] rounded-lg px-3 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-blue-500 w-3.5 h-3.5"
              />

              <label htmlFor="remember" className="text-xs text-gray-600">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full h-11.75 bg-[#087df5] hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Log in
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-xs text-gray-500 mt-5">
            Don't have an account?
            <span
              onClick={() => {
                navigate("/register");
              }}
              className="text-blue-500 font-semibold ml-1 cursor-pointer"
            >
              Sign up
            </span>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-5 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">Or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Google Login */}
          <button className="w-full h-11.75 border border-gray-200 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-sm text-gray-700">
            <span className="text-xl font-bold text-blue-500">G</span>
            Continue with Google
          </button>

          {/* Footer */}
          <p className="text-center text-[10px] text-gray-500 mt-6 leading-4">
            By continuing, you agree to LumeLink's
            <br />
            <a href="#" className="text-blue-500 font-semibold">
              Privacy Policy and Terms of Service.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
