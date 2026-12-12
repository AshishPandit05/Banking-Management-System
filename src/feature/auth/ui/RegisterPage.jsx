import { useState } from "react";
import { useNavigate } from "react-router";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#eeeeee] flex items-center justify-center p-4 md:p-8 overflow-x-hidden">
      <div className="w-full max-w-264 min-h-165 bg-white rounded-[22px] p-4 md:p-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* LEFT SECTION */}
        <div className="relative min-h-135.5 lg:min-h-0 rounded-2xl overflow-hidden bg-linear-to-br from-[#0878f9] via-[#159df5] to-[#0078ed] p-6 md:p-8">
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
          <h1 className="text-3xl font-bold text-black mb-10">Join Us</h1>

          <form className="space-y-4">
            {/* Phone */}
            <div>
              <label className="block text-xs text-gray-700 mb-2">
                Phone Number
              </label>

              <div className="flex items-center bg-[#f7f7f7] rounded-lg px-3 h-10.5">
                <span className="mr-2">IN</span>
                <span className="text-sm text-gray-800">+91</span>
                <input
                  type="tel"
                  placeholder="00000 00000"
                  className="bg-transparent outline-none px-2 w-full text-sm"
                />
              </div>
            </div>

            {/* Full Name and Username */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Brooklyn Simmons"
                  className="w-full h-10.5 bg-[#f7f7f7] rounded-lg px-3 text-xs outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="bsimmons"
                    className="w-full h-10.5 bg-[#f7f7f7] rounded-lg px-3 pr-8 text-xs outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <span className="absolute right-3 top-3 text-green-500">
                    ✓
                  </span>
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full h-10.5 bg-[#f7f7f7] rounded-lg px-3 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 text-lg"
                >
                  {showPassword ? "◉" : "◉"}
                </button>
              </div>

              <p className="text-[10px] text-gray-500 mt-2 leading-4">
                At least 12 characters, no more than 20 characters.
                <br />
                Use uppercase, lowercase letters, numbers, and symbols.
              </p>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full h-11.75 bg-[#087df5] hover:bg-blue-600 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              Continue
            </button>
          </form>

          {/* Login */}
          <p className="text-center text-xs text-gray-500 mt-4">
            Already have an account?
            <span
              onClick={() => {
                navigate("/");
              }}
              className="text-blue-500 font-semibold ml-1 cursor-pointer"
            >
              Log in
            </span>
          </p>

          {/* Divider */}
          <div className="flex items-center gap-5 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">Or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Google */}
          <button className="w-full h-11.75 border border-gray-200 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-sm text-gray-700">
            <span className="text-xl font-bold text-blue-500">G</span>
            Sign up with Google
          </button>

          {/* Terms */}
          <p className="text-center text-[10px] text-gray-500 mt-3 leading-4">
            By signing up, I confirm that I have read and agree to LumeLink's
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

export default RegisterPage;
