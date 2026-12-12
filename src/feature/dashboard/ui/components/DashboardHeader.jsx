import { Search, Bell } from "lucide-react";

const DashboardHeader = () => {
  return (
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-950">
          Dashboard
        </h1>
        <p className="mt-1 text-lg text-slate-600">Welcome back, Ashish 👋</p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 md:w-80">
          <Search size={21} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <button className="relative text-slate-700">
          <Bell size={25} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
        </button>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="Profile"
          className="h-12 w-12 rounded-full border-2 border-white object-cover shadow-sm"
        />
      </div>
    </div>
  );
};

export default DashboardHeader;
