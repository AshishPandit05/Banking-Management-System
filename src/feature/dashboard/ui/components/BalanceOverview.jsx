import { ChevronDown } from "lucide-react";

const BalanceOverview = () => {
  return (
    <div className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-950">Balance Overview</h2>

        <button className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
          6 Months
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="relative w-full">
        <div className="flex">
          <div className="flex h-48 flex-col justify-between pb-1 pr-3 text-sm text-slate-600">
            <span>3.0L</span>
            <span>2.5L</span>
            <span>2.0L</span>
            <span>1.5L</span>
            <span>1.0L</span>
          </div>

          <div className="min-w-0 flex-1">
            <svg
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              className="h-48 w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="balanceGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#2685F5" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#2685F5" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              {[0, 45, 90, 135, 179].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="600"
                  y2={y}
                  stroke="#E8EDF5"
                  strokeWidth="1"
                />
              ))}

              <path
                d="M0 140 C40 120, 50 112, 90 120 S150 90, 200 92 S260 108, 310 83 S370 48, 420 66 S480 76, 530 53 S570 28, 600 16 L600 180 L0 180 Z"
                fill="url(#balanceGradient)"
              />

              <path
                d="M0 140 C40 120, 50 112, 90 120 S150 90, 200 92 S260 108, 310 83 S370 48, 420 66 S480 76, 530 53 S570 28, 600 16"
                fill="none"
                stroke="#1475EB"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <circle
                cx="525"
                cy="53"
                r="7"
                fill="#1475EB"
                stroke="white"
                strokeWidth="3"
              />
            </svg>

            <div className="mt-3 flex justify-between text-sm text-slate-600">
              {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute right-[7%] top-2 rounded-xl border border-slate-100 bg-white px-3 py-2 text-sm font-bold text-gray-900 shadow-md">
          ₹2,84,500
        </div>
      </div>
    </div>
  );
};

export default BalanceOverview;
