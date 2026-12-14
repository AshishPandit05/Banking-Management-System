// import React from "react";
// import { Navigate } from "react-router";
// const navigate = Navigate;
// import {
//   LayoutDashboard,
//   Wallet,
//   ArrowLeftRight,
//   CreditCard,
//   Users,
//   UserRound,
//   Settings,
//   LogOut,
// } from "lucide-react";

// const Navbar = () => {
//   const navItems = [
//     { name: "Dashboard", icon: LayoutDashboard },
//     { name: "Check Balance", icon: Wallet },
//     { name: "Transactions", icon: ArrowLeftRight },
//     { name: "Cards", icon: CreditCard },
//     { name: "Users", icon: Users },
//     { name: "Profile", icon: UserRound },
//     { name: "Settings", icon: Settings },
//   ];

//   return (
//     <aside className="flex h-screen w-72 shrink-0 flex-col rounded-2xl bg-linear-to-b from-blue-600 to-blue-500 px-4 py-7 text-white">
//       {/* Logo */}
//       <div className="mb-10 px-4">
//         <h1 className="text-2xl font-bold tracking-tight">LumeBank</h1>
//       </div>

//       {/* Navigation */}
//       <nav className="flex flex-col gap-2">
//         {navItems.map((item) => {
//           const Icon = item.icon;

//           return (
//             <div
//               key={item.name}
//               className={`flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-200 ${
//                 item.name === "Cards"
//                   ? "bg-blue-400/70 shadow-sm"
//                   : "hover:bg-blue-400/50"
//               }`}
//             >
//               <Icon size={23} strokeWidth={2} />

//               <span className="text-base font-medium">{item.name}</span>
//             </div>
//           );
//         })}
//       </nav>

//       {/* Logout */}
//       <div className="mt-auto">
//         <div className="flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 transition hover:bg-blue-400/50">
//           <LogOut size={23} />
//           <span className="text-base font-medium">Logout</span>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Navbar;

import React from "react";
import { NavLink } from "react-router";

import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  CreditCard,
  Users,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

const Navbar = () => {
  const activeStyle = "bg-blue-400/70 shadow-sm";

  const inactiveStyle = "hover:bg-blue-400/50";

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col rounded-2xl bg-linear-to-b from-blue-600 to-blue-500 px-4 py-7 text-white">
      {/* Logo */}
      <div className="mb-10 px-4">
        <h1 className="text-2xl font-bold tracking-tight">LumeBank</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <LayoutDashboard size={23} />
          <span className="text-base font-medium">Dashboard</span>
        </NavLink>

        <NavLink
          to="/balance"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <Wallet size={23} />
          <span className="text-base font-medium">Check Balance</span>
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <ArrowLeftRight size={23} />
          <span className="text-base font-medium">Transactions</span>
        </NavLink>

        <NavLink
          to="/cards"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <CreditCard size={23} />
          <span className="text-base font-medium">Cards</span>
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <Users size={23} />
          <span className="text-base font-medium">Users</span>
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <UserRound size={23} />
          <span className="text-base font-medium">Profile</span>
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all ${isActive ? activeStyle : inactiveStyle}`
          }
        >
          <Settings size={23} />
          <span className="text-base font-medium">Settings</span>
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="mt-auto">
        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3.5 transition hover:bg-blue-400/50">
          <LogOut size={23} />
          <span className="text-base font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
