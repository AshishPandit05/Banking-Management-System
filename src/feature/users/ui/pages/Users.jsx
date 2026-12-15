import React from "react";
import {
  Search,
  Bell,
  UserRound,
  Users,
  Clock,
  Ban,
  ArrowUp,
  Filter,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

// -------------------- USERS DATA --------------------

const users = [
  {
    name: "Ashish Pandit",
    email: "ashish.pandit@lumebank.com",
    account: "LBK100245",
    role: "Admin",
    joined: "Jan 12, 2025",
    status: "Active",
    initials: "AP",
    color: "blue",
  },
  {
    name: "Rohan Singh",
    email: "rohan.singh@lumebank.com",
    account: "LBK100246",
    role: "Customer",
    joined: "Feb 03, 2025",
    status: "Active",
    initials: "RS",
    color: "purple",
  },
  {
    name: "Neha Kapoor",
    email: "neha.kapoor@lumebank.com",
    account: "LBK100247",
    role: "Customer",
    joined: "Feb 10, 2025",
    status: "Pending",
    initials: "NK",
    color: "orange",
  },
  {
    name: "Vivek Patel",
    email: "vivek.patel@lumebank.com",
    account: "LBK100248",
    role: "Manager",
    joined: "Feb 14, 2025",
    status: "Active",
    initials: "VP",
    color: "green",
  },
  {
    name: "Simran Mehta",
    email: "simran.mehta@lumebank.com",
    account: "LBK100249",
    role: "Customer",
    joined: "Feb 18, 2025",
    status: "Blocked",
    initials: "SM",
    color: "red",
  },
];

// -------------------- SUMMARY DATA --------------------

const summaryData = [
  {
    title: "Total Users",
    value: "1,210",
    change: "+10.4%",
    icon: Users,
    color: "blue",
  },
  {
    title: "Active Users",
    value: "1,145",
    change: "+12.2%",
    icon: UserRound,
    color: "blue",
  },
  {
    title: "Pending Users",
    value: "38",
    change: "+2.7%",
    icon: Clock,
    color: "orange",
  },
  {
    title: "Blocked Users",
    value: "27",
    change: "+1.1%",
    icon: Ban,
    color: "red",
  },
];

// -------------------- HEADER --------------------

const UsersHeader = () => {
  return (
    <header className="flex shrink-0 items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          Users
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Manage all bank users and their access
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden h-12 w-64 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 md:flex xl:w-72">
          <Search size={20} className="shrink-0 text-slate-600" />
          <input
            type="text"
            placeholder="Search users..."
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

// -------------------- SUMMARY CARD --------------------

const SummaryCard = ({ title, value, change, icon: Icon, color }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-500",
    red: "bg-red-50 text-red-500",
  };

  const textColors = {
    blue: "text-green-600",
    orange: "text-orange-500",
    red: "text-red-500",
  };

  return (
    <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:gap-4 sm:p-5">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles[color]}`}
      >
        <Icon size={27} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-slate-600 sm:text-sm">
          {title}
        </p>

        <h2 className="mt-2 text-xl font-bold text-gray-950 sm:text-2xl">
          {value}
        </h2>

        <p className={`mt-2 text-sm font-semibold ${textColors[color]}`}>
          ↑ {change}
        </p>
      </div>
    </div>
  );
};

// -------------------- SUMMARY SECTION --------------------

const UsersSummary = () => {
  return (
    <section className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
      {summaryData.map((item) => (
        <SummaryCard key={item.title} {...item} />
      ))}
    </section>
  );
};

// -------------------- FILTER SECTION --------------------

const UsersFilters = () => {
  return (
    <section className="flex shrink-0 flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm">
          All Users
        </button>

        <button className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-blue-50">
          Active
        </button>

        <button className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-blue-50">
          Pending
        </button>

        <button className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-blue-50">
          Blocked
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm">
          <Filter size={18} />
          Role: All
          <ChevronDown size={17} />
        </button>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Plus size={19} />
          Add User
        </button>
      </div>
    </section>
  );
};

// -------------------- AVATAR --------------------

const UserAvatar = ({ initials, color }) => {
  const styles = {
    blue: "bg-sky-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold ${styles[color]}`}
    >
      {initials}
    </div>
  );
};

// -------------------- ROLE BADGE --------------------

const RoleBadge = ({ role }) => {
  const styles = {
    Admin: "bg-sky-100 text-blue-700",
    Customer: "bg-slate-100 text-slate-700",
    Manager: "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${styles[role]}`}
    >
      {role}
    </span>
  );
};

// -------------------- STATUS BADGE --------------------

const StatusBadge = ({ status }) => {
  const styles = {
    Active: "bg-green-100 text-green-700",
    Pending: "bg-amber-100 text-amber-700",
    Blocked: "bg-red-100 text-red-600",
  };

  return (
    <span
      className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
};

// -------------------- USER ACTIONS --------------------

const UserActions = () => {
  return (
    <div className="flex items-center gap-3 text-slate-600">
      <button className="transition hover:text-blue-600" aria-label="View user">
        <Eye size={20} />
      </button>

      <button className="transition hover:text-blue-600" aria-label="Edit user">
        <Pencil size={20} />
      </button>

      <button
        className="transition hover:text-red-600"
        aria-label="Delete user"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

// -------------------- USER TABLE ROW --------------------

const UserTableRow = ({ user }) => {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-blue-50/30">
      <td className="px-4 py-3">
        <input type="checkbox" className="h-4 w-4 accent-blue-600" />
      </td>

      <td className="px-3 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <UserAvatar initials={user.initials} color={user.color} />

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-gray-950">
              {user.name}
            </h3>
            <p className="truncate text-xs text-slate-600">{user.email}</p>
          </div>
        </div>
      </td>

      <td className="whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-800">
        {user.account}
      </td>

      <td className="px-3 py-3">
        <RoleBadge role={user.role} />
      </td>

      <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-800">
        {user.joined}
      </td>

      <td className="px-3 py-3">
        <StatusBadge status={user.status} />
      </td>

      <td className="px-3 py-3">
        <UserActions />
      </td>
    </tr>
  );
};

// -------------------- PAGINATION --------------------

const Pagination = () => {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:px-6">
      <p className="text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-800">1 – 5</span> of{" "}
        <span className="font-semibold text-slate-800">1,210 users</span>
      </p>

      <div className="flex items-center gap-1.5">
        <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-blue-50">
          <ChevronLeft size={19} />
        </button>

        <button className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white">
          1
        </button>

        <button className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm hover:bg-blue-50">
          2
        </button>

        <button className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm hover:bg-blue-50">
          3
        </button>

        <span className="px-1 text-slate-500">...</span>

        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-blue-50">
          242
        </button>

        <button className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-blue-50">
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
};

// -------------------- USERS TABLE --------------------

const UsersTable = () => {
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-250 border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-blue-50/80">
            <tr className="text-sm font-semibold text-slate-700">
              <th className="w-12 px-4 py-4">
                <input type="checkbox" className="h-4 w-4 accent-blue-600" />
              </th>
              <th className="px-3 py-4">User</th>
              <th className="px-3 py-4">Account No.</th>
              <th className="px-3 py-4">Role</th>
              <th className="px-3 py-4">Joined On</th>
              <th className="px-3 py-4">Status</th>
              <th className="px-3 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <UserTableRow key={user.account} user={user} />
            ))}
          </tbody>
        </table>
      </div>

      <Pagination />
    </section>
  );
};

// -------------------- MOBILE USER CARDS --------------------

const MobileUsersList = () => {
  return (
    <section className="grid min-h-0 flex-1 content-start grid-cols-1 gap-3 overflow-y-auto lg:hidden">
      {users.map((user) => (
        <div
          key={user.account}
          className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <UserAvatar initials={user.initials} color={user.color} />

            <div className="min-w-0 flex-1">
              <h3 className="truncate font-bold text-gray-950">{user.name}</h3>
              <p className="truncate text-xs text-slate-500">{user.email}</p>
            </div>

            <UserActions />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
            <div>
              <p className="text-xs text-slate-500">Account No.</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.account}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Joined On</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {user.joined}
              </p>
            </div>

            <div>
              <RoleBadge role={user.role} />
            </div>

            <div className="text-right">
              <StatusBadge status={user.status} />
            </div>
          </div>
        </div>
      ))}

      <Pagination />
    </section>
  );
};

// -------------------- MAIN PAGE --------------------

const UsersPage = () => {
  return (
    <div className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto bg-[#f8faff] p-4 sm:gap-5 sm:p-6 xl:gap-6 xl:p-7 lg:overflow-hidden">
      <UsersHeader />

      <UsersSummary />

      <UsersFilters />

      <div className="hidden min-h-0 flex-1 lg:flex">
        <UsersTable />
      </div>

      <MobileUsersList />
    </div>
  );
};

export default UsersPage;
