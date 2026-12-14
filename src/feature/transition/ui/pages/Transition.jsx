import React from "react";
import {
  Search,
  Bell,
  UserRound,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  CalendarDays,
  Download,
  ChevronDown,
  MoreVertical,
  Zap,
  Send,
  Landmark,
  Percent,
} from "lucide-react";

// Summary Card Data
const summaryData = [
  {
    title: "Total Credits",
    amount: "₹3,56,000.00",
    change: "+12.4%",
    icon: ArrowUp,
    color: "green",
  },
  {
    title: "Total Debits",
    amount: "₹71,500.00",
    change: "-8.2%",
    icon: ArrowDown,
    color: "red",
  },
  {
    title: "Total Transactions",
    amount: "156",
    change: "+12%",
    icon: ArrowLeftRight,
    color: "blue",
  },
  {
    title: "This Month",
    amount: "₹2,84,500.00",
    change: "+4.2%",
    icon: CalendarDays,
    color: "blue",
  },
];

// Transaction Data
const transactions = [
  {
    date: "Nov 29, 2026",
    title: "Salary Credit",
    description: "From: LumeBank Pvt. Ltd.",
    type: "Credit",
    amount: "+₹80,000.00",
    status: "Success",
    icon: ArrowDown,
    color: "green",
  },
  {
    date: "Nov 27, 2026",
    title: "Electricity Bill",
    description: "To: UP Power Corporation",
    type: "Debit",
    amount: "-₹2,450.00",
    status: "Success",
    icon: Zap,
    color: "orange",
  },
  {
    date: "Nov 26, 2026",
    title: "UPI Transfer",
    description: "To: rohan.mehta@upi",
    type: "Debit",
    amount: "-₹5,000.00",
    status: "Success",
    icon: Send,
    color: "blue",
  },
  {
    date: "Nov 24, 2026",
    title: "ATM Withdrawal",
    description: "ATM ID: LMBK0823",
    type: "Debit",
    amount: "-₹10,000.00",
    status: "Success",
    icon: Landmark,
    color: "blue",
  },
  {
    date: "Nov 22, 2026",
    title: "Interest Credit",
    description: "Savings Account",
    type: "Credit",
    amount: "+₹1,250.00",
    status: "Success",
    icon: Percent,
    color: "blue",
  },
];

// Header
const TransactionsHeader = () => {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          Transactions
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          View and manage all your transactions
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden h-12 w-64 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 md:flex xl:w-72">
          <Search size={20} className="shrink-0 text-slate-600" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <button className="relative rounded-full p-2 text-slate-700 hover:bg-blue-50">
          <Bell size={24} />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <UserRound size={25} />
        </div>
      </div>
    </header>
  );
};

// Summary Card
const SummaryCard = ({ title, amount, change, icon: Icon, color }) => {
  const colors = {
    green: {
      bg: "bg-green-50",
      text: "text-green-600",
    },
    red: {
      bg: "bg-red-50",
      text: "text-red-600",
    },
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-600",
    },
  };

  const style = colors[color];

  return (
    <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:gap-4 sm:p-5">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${style.bg} ${style.text}`}
      >
        <Icon size={27} strokeWidth={2.3} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-slate-600 sm:text-sm">
          {title}
        </p>

        <h2 className="mt-2 truncate text-lg font-bold text-gray-950 sm:text-xl xl:text-2xl">
          {amount}
        </h2>

        <p className={`mt-2 text-sm font-semibold ${style.text}`}>
          {color === "red" ? "↓" : "↑"} {change}
        </p>
      </div>
    </div>
  );
};

// Summary Section
const TransactionSummary = () => {
  return (
    <section className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
      {summaryData.map((item) => (
        <SummaryCard key={item.title} {...item} />
      ))}
    </section>
  );
};

// Filters Section
const TransactionFilters = () => {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <button className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm">
          All
        </button>

        <button className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-blue-50">
          Credit
        </button>

        <button className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-blue-50">
          Debit
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm">
          <CalendarDays size={19} />
          <span>Nov 01, 2026 – Nov 30, 2026</span>
          <ChevronDown size={17} />
        </button>

        <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50">
          <Download size={19} />
          Export
        </button>
      </div>
    </div>
  );
};

// Transaction Row
const TransactionRow = ({ transaction }) => {
  const Icon = transaction.icon;

  return (
    <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)_minmax(65px,0.8fr)_minmax(100px,1.2fr)_minmax(80px,0.9fr)_20px] items-center gap-2 border-b border-slate-100 px-4 py-3 last:border-none sm:gap-3 sm:px-5">
      <p className="text-xs font-medium text-slate-700 sm:text-sm">
        {transaction.date}
      </p>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            transaction.color === "green"
              ? "bg-green-50 text-green-600"
              : transaction.color === "orange"
                ? "bg-orange-50 text-orange-500"
                : "bg-blue-50 text-blue-600"
          }`}
        >
          <Icon size={22} strokeWidth={2.4} />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-xs font-bold text-gray-950 sm:text-sm">
            {transaction.title}
          </h3>
          <p className="truncate text-[11px] text-slate-600 sm:text-xs">
            {transaction.description}
          </p>
        </div>
      </div>

      <div>
        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            transaction.type === "Credit"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {transaction.type}
        </span>
      </div>

      <p
        className={`whitespace-nowrap text-xs font-bold sm:text-sm ${
          transaction.type === "Credit" ? "text-green-600" : "text-red-600"
        }`}
      >
        {transaction.amount}
      </p>

      <div>
        <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
          {transaction.status}
        </span>
      </div>

      <button className="text-slate-500 transition hover:text-blue-600">
        <MoreVertical size={20} />
      </button>
    </div>
  );
};

// Transaction Table
const TransactionTable = () => {
  return (
    <>
      {/* Desktop Table */}
      <section className="hidden min-h-0 flex-1 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm lg:flex lg:flex-col">
        <div className="grid shrink-0 grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)_minmax(65px,0.8fr)_minmax(100px,1.2fr)_minmax(80px,0.9fr)_20px] gap-2 bg-blue-50/70 px-4 py-4 text-sm font-semibold text-slate-700 sm:gap-3 sm:px-5">
          <span>Date</span>
          <span>Transaction Details</span>
          <span>Type</span>
          <span>Amount</span>
          <span>Status</span>
          <span />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {transactions.map((transaction) => (
            <TransactionRow key={transaction.title} transaction={transaction} />
          ))}
        </div>
      </section>

      {/* Mobile and Tablet Cards */}
      <section className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-y-auto lg:hidden">
        {transactions.map((transaction) => {
          const Icon = transaction.icon;

          return (
            <div
              key={transaction.title}
              className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-gray-950">
                    {transaction.title}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    {transaction.description}
                  </p>
                </div>

                <MoreVertical size={20} className="shrink-0 text-slate-500" />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-500">{transaction.date}</p>
                  <p
                    className={`mt-1 font-bold ${
                      transaction.type === "Credit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.amount}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      transaction.type === "Credit"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {transaction.type}
                  </span>

                  <span className="text-xs font-semibold text-green-600">
                    {transaction.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};

// Main Page
const Transactions = () => {
  return (
    <div className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto bg-[#f8faff] p-4 sm:gap-5 sm:p-6 xl:gap-6 xl:p-7 lg:overflow-hidden">
      <TransactionsHeader />

      <TransactionSummary />

      <TransactionFilters />

      <TransactionTable />
    </div>
  );
};

export default Transactions;
