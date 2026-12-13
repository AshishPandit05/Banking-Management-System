import React from "react";
import {
  Search,
  Bell,
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Eye,
  EyeOff,
  Plus,
  Send,
  Download,
  History,
  MoreHorizontal,
  ShoppingBag,
  Utensils,
  Briefcase,
  Zap,
} from "lucide-react";

// Sample transaction data
const transactions = [
  {
    name: "Salary Deposit",
    category: "Monthly Salary",
    date: "Dec 07, 2026 · 09:30 AM",
    amount: "+₹45,000.00",
    type: "income",
    icon: Briefcase,
    color: "green",
  },
  {
    name: "Amazon Purchase",
    category: "Shopping",
    date: "Dec 06, 2026 · 02:15 PM",
    amount: "-₹2,499.00",
    type: "expense",
    icon: ShoppingBag,
    color: "blue",
  },
  {
    name: "Restaurant Payment",
    category: "Food & Dining",
    date: "Dec 05, 2026 · 08:45 PM",
    amount: "-₹850.00",
    type: "expense",
    icon: Utensils,
    color: "purple",
  },
  {
    name: "Electricity Bill",
    category: "Utility",
    date: "Dec 04, 2026 · 11:20 AM",
    amount: "-₹1,200.00",
    type: "expense",
    icon: Zap,
    color: "orange",
  },
];

// Header
const BalanceHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div>
        <h1 className="text-3xl font-bold text-gray-950">Check Balance</h1>
        <p className="mt-1 text-gray-500">
          Monitor your account balance and finances
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3 w-full sm:w-64">
          <Search size={19} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button className="relative text-gray-600">
          <Bell size={24} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-blue-600" />
        </button>

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt="Profile"
          className="h-11 w-11 rounded-full object-cover"
        />
      </div>
    </div>
  );
};

// Total Balance
const TotalBalance = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-600 via-blue-700 to-indigo-700 p-7 sm:p-9 text-white shadow-lg">
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-400/20 blur-2xl" />
      <div className="absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-indigo-400/30 blur-2xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-blue-100">
            <Wallet size={21} />
            <span className="text-sm font-medium">Total Available Balance</span>
          </div>

          <button className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm hover:bg-white/20">
            <Eye size={17} />
            Hide Balance
          </button>
        </div>

        <div className="mt-7">
          <p className="text-sm text-blue-100">Your current account balance</p>

          <h2 className="mt-2 text-4xl sm:text-5xl font-bold tracking-tight">
            ₹2,45,850.00
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-400/20 px-3 py-1 text-sm text-green-100">
              +12.5%
            </span>
            <span className="text-sm text-blue-100">
              Compared to last month
            </span>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-5">
          <div>
            <p className="text-xs text-blue-200">Account Holder</p>
            <p className="mt-1 font-semibold">Ashish Pandit</p>
          </div>

          <div>
            <p className="text-xs text-blue-200">Account Number</p>
            <p className="mt-1 font-semibold tracking-wider">•••• •••• 4321</p>
          </div>

          <div>
            <p className="text-xs text-blue-200">Account Type</p>
            <p className="mt-1 font-semibold">Savings Account</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Account Summary
const AccountSummary = () => {
  const summaries = [
    {
      title: "Total Income",
      amount: "₹85,000",
      description: "This month",
      icon: ArrowDownLeft,
      color: "green",
    },
    {
      title: "Total Expenses",
      amount: "₹32,500",
      description: "This month",
      icon: ArrowUpRight,
      color: "red",
    },
    {
      title: "Total Savings",
      amount: "₹52,500",
      description: "This month",
      icon: Wallet,
      color: "blue",
    },
  ];

  const colors = {
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {summaries.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{item.title}</p>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[item.color]}`}
              >
                <Icon size={23} />
              </div>
            </div>

            <h3 className="mt-5 text-2xl font-bold text-gray-900">
              {item.amount}
            </h3>

            <p className="mt-1 text-sm text-gray-400">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
};

// Quick Actions
const BalanceActions = () => {
  const actions = [
    { title: "Add Money", icon: Plus },
    { title: "Transfer", icon: Send },
    { title: "Withdraw", icon: Download },
    { title: "History", icon: History },
  ];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-bold text-gray-900">Quick Actions</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className="flex flex-col items-center justify-center gap-3 rounded-xl border border-gray-100 bg-gray-50/50 p-5 transition hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Icon size={23} />
              </div>

              <span className="text-sm font-semibold text-gray-700">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Monthly Overview
const MonthlyOverview = () => {
  const months = [
    { name: "Jan", income: 65, expense: 35 },
    { name: "Feb", income: 80, expense: 45 },
    { name: "Mar", income: 55, expense: 30 },
    { name: "Apr", income: 90, expense: 50 },
    { name: "May", income: 70, expense: 40 },
    { name: "Jun", income: 100, expense: 55 },
  ];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Monthly Overview</h2>
          <p className="mt-1 text-sm text-gray-400">Income vs Expenses</p>
        </div>

        <select className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm outline-none">
          <option>Last 6 Months</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="mt-8 flex h-48 items-end justify-around gap-4 border-b border-gray-100 pb-2">
        {months.map((month, index) => (
          <div
            key={index}
            className="flex h-full flex-1 flex-col items-center justify-end gap-3"
          >
            <div className="flex h-full w-full items-end justify-center gap-1">
              <div
                style={{ height: `${month.income}%` }}
                className="w-3 sm:w-6 rounded-t-md bg-blue-600"
              />

              <div
                style={{ height: `${month.expense}%` }}
                className="w-3 sm:w-6 rounded-t-md bg-blue-200"
              />
            </div>

            <span className="text-xs text-gray-500">{month.name}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          Income
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="h-3 w-3 rounded-full bg-blue-200" />
          Expenses
        </div>
      </div>
    </div>
  );
};

// Recent Transactions
const RecentTransactions = () => {
  const iconColors = {
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Recent Transactions
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Your latest account activity
          </p>
        </div>

        <button className="text-sm font-semibold text-blue-600 hover:text-blue-800">
          View All
        </button>
      </div>

      <div>
        {transactions.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-center justify-between gap-3 border-b border-gray-100 py-4 last:border-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconColors[item.color]}`}
                >
                  <Icon size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{item.date}</p>
                </div>
              </div>

              <span
                className={`shrink-0 text-sm font-bold ${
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

// Main Balance Page
const BalancePage = () => {
  return (
    <div className="min-h-screen bg-[#f8faff] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <BalanceHeader />

        <TotalBalance />

        <AccountSummary />

        <BalanceActions />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <MonthlyOverview />
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
};

export default BalancePage;
