import React from "react";
import {
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  CreditCard,
  CalendarDays,
  ShieldCheck,
  Radio,
  Plus,
  LockKeyhole,
  SlidersHorizontal,
  RefreshCw,
  ShoppingCart,
  Fuel,
  Utensils,
  ArrowLeftRight,
} from "lucide-react";

// Sample Data
const transactions = [
  {
    title: "Amazon Purchase",
    date: "Nov 29, 2026 · 10:24 AM",
    amount: "-₹4,299.00",
    type: "expense",
    icon: ShoppingCart,
    color: "green",
  },
  {
    title: "Fuel Station",
    date: "Nov 27, 2026 · 06:12 PM",
    amount: "-₹2,000.00",
    type: "expense",
    icon: Fuel,
    color: "blue",
  },
  {
    title: "Restaurant Payment",
    date: "Nov 26, 2026 · 08:45 PM",
    amount: "-₹1,250.00",
    type: "expense",
    icon: Utensils,
    color: "purple",
  },
  {
    title: "Refund from Flipkart",
    date: "Nov 25, 2026 · 02:10 PM",
    amount: "+₹4,299.00",
    type: "income",
    icon: ArrowLeftRight,
    color: "green",
  },
];

const spendingData = [
  {
    name: "Shopping",
    percentage: "42%",
    amount: "₹17,850",
    color: "bg-blue-600",
  },
  {
    name: "Food & Dining",
    percentage: "24%",
    amount: "₹10,200",
    color: "bg-blue-400",
  },
  {
    name: "Transport",
    percentage: "18%",
    amount: "₹7,650",
    color: "bg-blue-300",
  },
  { name: "Others", percentage: "16%", amount: "₹6,800", color: "bg-blue-200" },
];

// Header
const CardsHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div>
        <h1 className="text-3xl font-bold text-gray-950">My Cards</h1>
        <p className="mt-1 text-gray-500">Manage your debit and credit cards</p>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3 w-full sm:w-72">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search cards..."
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>

        <button className="relative text-gray-600">
          <Bell size={25} />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
        </button>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="Profile"
          className="h-12 w-12 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

// Bank Card
const BankCard = () => {
  return (
    <div className="relative flex items-center justify-center py-5">
      <button className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md text-gray-600 hover:bg-gray-50">
        <ChevronLeft size={24} />
      </button>

      <div className="relative w-full max-w-105">
        {/* Back Cards */}
        <div className="absolute left-0 top-5 h-57.5 w-full rotate-[-7deg] rounded-2xl bg-blue-100" />
        <div className="absolute left-0 top-3 h-57.5 w-full rotate-[5deg] rounded-2xl bg-blue-200/70" />

        {/* Main Card */}
        <div className="relative z-10 flex h-62.5 flex-col justify-between overflow-hidden rounded-[22px] bg-linear-to-br from-blue-600 via-blue-700 to-indigo-700 p-7 text-white shadow-xl">
          <div className="absolute -right-10 top-16 h-48 w-72 rotate-[-35deg] rounded-full bg-blue-500/40 blur-sm" />
          <div className="absolute -right-16 -bottom-32 h-64 w-64 rounded-full bg-indigo-400/40 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">LumeBank</h2>
            <Radio size={32} className="rotate-90" />
          </div>

          <div className="relative space-y-3">
            <div className="h-10 w-14 rounded-lg border border-yellow-500/50 bg-linear-to-br from-yellow-200 to-yellow-500" />

            <p className="text-xl tracking-[5px] font-medium">•••• •••• 4321</p>
          </div>

          <div className="relative flex items-end justify-between">
            <p className="font-medium text-lg">Ashish Pandit</p>
            <h2 className="text-4xl font-black italic">VISA</h2>
          </div>
        </div>
      </div>

      <button className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md text-gray-600 hover:bg-gray-50">
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

// Card Details
const CardDetails = () => {
  const details = [
    { label: "Card Type", value: "Visa Debit Card", icon: CreditCard },
    { label: "Expiry Date", value: "09 / 29", icon: CalendarDays },
    { label: "Card Status", value: "Active", icon: ShieldCheck },
    { label: "Contactless Payment", value: "Enabled", icon: Radio },
    { label: "Daily Limit", value: "₹1,00,000", icon: CreditCard },
  ];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Card Details</h2>
        <MoreVertical size={22} className="text-gray-500 cursor-pointer" />
      </div>

      <div>
        {details.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="grid grid-cols-[32px_1fr_1fr] items-center gap-3 border-b border-gray-100 py-3 last:border-0"
            >
              <Icon size={22} className="text-slate-600" />

              <span className="text-sm sm:text-base text-slate-600">
                {item.label}
              </span>

              {item.label === "Card Status" ? (
                <span className="w-fit rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700">
                  {item.value}
                </span>
              ) : (
                <span className="text-sm sm:text-base font-semibold text-gray-900">
                  {item.value}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Card Actions
const CardActions = () => {
  const actions = [
    { title: "Add New Card", icon: Plus },
    { title: "Manage PIN", icon: LockKeyhole },
    { title: "Set Card Limit", icon: SlidersHorizontal },
    { title: "Block Card", icon: CreditCard },
    { title: "Replace Card", icon: RefreshCw },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
      {actions.map((action, index) => {
        const Icon = action.icon;

        return (
          <button
            key={index}
            className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Icon size={26} />
            </div>

            <span className="text-sm font-medium text-slate-700">
              {action.title}
            </span>
          </button>
        );
      })}
    </div>
  );
};

// Card Transactions
const CardTransactions = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Card Transactions</h2>
        <button className="text-sm font-semibold text-blue-600 hover:text-blue-800">
          View All
        </button>
      </div>

      <div>
        {transactions.map((item, index) => {
          const Icon = item.icon;

          const iconColors = {
            green: "bg-green-50 text-green-600",
            blue: "bg-blue-50 text-blue-600",
            purple: "bg-purple-50 text-purple-600",
          };

          return (
            <div
              key={index}
              className="flex items-center justify-between gap-3 border-b border-gray-100 py-3 last:border-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconColors[item.color]}`}
                >
                  <Icon size={23} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">{item.date}</p>
                </div>
              </div>

              <span
                className={`shrink-0 text-sm sm:text-base font-bold ${
                  item.type === "income" ? "text-green-600" : "text-red-500"
                }`}
              >
                {item.amount}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Spending Overview
const SpendingOverview = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-900">Spending Overview</h2>

        <select className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm outline-none">
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="flex flex-col items-center gap-7 md:flex-row">
        {/* Donut Chart */}
        <div
          className="relative flex h-52 w-52 shrink-0 items-center justify-center rounded-full"
          style={{
            background:
              "conic-gradient(#155eef 0% 42%, #60a5fa 42% 66%, #93c5fd 66% 84%, #dbeafe 84% 100%)",
          }}
        >
          <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
            <h3 className="text-2xl font-bold text-gray-900">₹42,500</h3>
            <p className="mt-1 text-sm text-slate-600">Total Spent</p>
          </div>
        </div>

        {/* Spending Categories */}
        <div className="w-full flex-1">
          {spendingData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-2 border-b border-gray-100 py-3 last:border-0"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`h-3 w-3 shrink-0 rounded-full ${item.color}`}
                />
                <span className="text-sm font-medium text-gray-800">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-5">
                <span className="text-sm text-slate-500">
                  {item.percentage}
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {item.amount}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Cards Page
const Cards = () => {
  return (
    <div className="min-h-screen bg-[#f8faff] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <CardsHeader />

        {/* Card and Details */}
        <div className="grid grid-cols-1 items-center gap-6 xl:grid-cols-2">
          <div>
            <BankCard />

            <div className="mt-2 flex justify-center gap-3">
              <span className="h-3 w-3 rounded-full bg-blue-600" />
              <span className="h-3 w-3 rounded-full bg-blue-200" />
              <span className="h-3 w-3 rounded-full bg-blue-200" />
            </div>
          </div>

          <CardDetails />
        </div>

        {/* Actions */}
        <CardActions />

        {/* Transactions and Spending */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <CardTransactions />
          <SpendingOverview />
        </div>
      </div>
    </div>
  );
};

export default Cards;
