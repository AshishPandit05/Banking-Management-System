import React from "react";
import {
  Search,
  Bell,
  UserRound,
  CreditCard,
  Phone,
  Mail,
  Landmark,
  CalendarDays,
  Pencil,
  ShieldCheck,
  ChevronRight,
  LogOut,
} from "lucide-react";

const personalDetails = [
  { label: "Full Name", value: "Ashish Pandit", icon: UserRound },
  { label: "User ID", value: "LBK100245", icon: CreditCard },
  { label: "Phone Number", value: "+91 98765 43210", icon: Phone },
  { label: "Email", value: "ashish.pandit@lumebank.com", icon: Mail },
  { label: "Account Type", value: "Savings Account", icon: Landmark },
  { label: "Member Since", value: "Jan 12, 2025", icon: CalendarDays },
];

const accountOptions = [
  {
    title: "Security",
    description: "Change password, 2FA and more",
    icon: ShieldCheck,
  },
  {
    title: "Linked Accounts",
    description: "Manage your bank and UPI accounts",
    icon: CreditCard,
  },
  {
    title: "Notifications",
    description: "Manage email and SMS alerts",
    icon: Bell,
  },
];

const ProfileHeader = () => {
  return (
    <header className="flex shrink-0 items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-950">
          Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Manage your personal information
        </p>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden h-12 w-64 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 shadow-sm md:flex xl:w-80">
          <Search size={21} className="shrink-0 text-slate-600" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
          />
        </div>

        <button className="relative rounded-full p-2 text-slate-700 transition hover:bg-blue-50">
          <Bell size={25} />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-blue-100 text-blue-700">
          <UserRound size={25} />
        </div>
      </div>
    </header>
  );
};

const ProfileCard = () => {
  return (
    <section className="relative flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-blue-600 to-blue-500 px-5 py-7 text-center text-white shadow-md">
      {/* Background decoration */}
      <div className="absolute -bottom-20 -left-10 h-44 w-72 rounded-[50%] bg-blue-400/50" />
      <div className="absolute -bottom-16 -right-16 h-40 w-72 rounded-[50%] bg-blue-400/40" />

      {/* Profile Avatar */}
      <div className="relative z-10 mb-5 flex h-32 w-32 shrink-0 items-center justify-center rounded-full border-[5px] border-white/90 bg-blue-100 text-blue-700 shadow-lg">
        <UserRound size={65} strokeWidth={1.5} />
      </div>

      <h2 className="relative z-10 text-2xl font-bold sm:text-3xl">
        Ashish Pandit
      </h2>

      <p className="relative z-10 mt-2 break-all text-sm text-blue-50 sm:text-base">
        ashish.pandit@lumebank.com
      </p>

      <div className="relative z-10 mt-6 flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 text-sm font-semibold text-blue-700">
        Verified
        <ShieldCheck size={19} className="text-green-600" />
      </div>
    </section>
  );
};

const PersonalDetails = () => {
  return (
    <section className="flex min-h-0 flex-col rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-950 sm:text-2xl">
          Personal Details
        </h2>

        <button className="flex shrink-0 items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100">
          <Pencil size={18} />
          Edit
        </button>
      </div>

      <div className="min-h-0 flex-1">
        {personalDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`grid min-h-12 grid-cols-[28px_minmax(100px,0.8fr)_minmax(0,1.2fr)] items-center gap-3 py-2 sm:min-h-14.25 sm:gap-4 ${
                index !== personalDetails.length - 1
                  ? "border-b border-slate-200"
                  : ""
              }`}
            >
              <Icon size={23} className="text-slate-600" />

              <span className="truncate text-sm font-medium text-slate-600 sm:text-base">
                {item.label}
              </span>

              <span className="wrap-break-words text-sm font-semibold text-gray-950 sm:text-base">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const AccountOptionCard = ({ title, description, icon: Icon }) => {
  return (
    <button className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-4 sm:p-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Icon size={30} strokeWidth={2} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-bold text-gray-950 sm:text-lg">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {description}
        </p>
      </div>

      <ChevronRight size={22} className="shrink-0 text-slate-500" />
    </button>
  );
};

const ProfilePage = () => {
  return (
    <div className="flex h-full min-h-0 flex-col gap-5 bg-[#f8faff] p-4 sm:gap-6 sm:p-6 xl:p-7">
      {/* Header */}
      <ProfileHeader />

      {/* Main Profile Section */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.65fr] xl:gap-7">
        <ProfileCard />
        <PersonalDetails />
      </div>

      {/* Bottom Options */}
      <div className="grid shrink-0 grid-cols-1 gap-4 md:grid-cols-3 xl:gap-6">
        {accountOptions.map((option) => (
          <AccountOptionCard key={option.title} {...option} />
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;
