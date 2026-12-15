import React, { Children } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "../feature/auth/ui/LoginPage";
import RegisterPage from "../feature/auth/ui/RegisterPage";
import MainLayout from "../Layouts/MainLayout";
import AuthLayout from "../Layouts/AuthLayout";
import Transitions from "../feature/transition/ui/pages/Transition";
import UsersPage from "../feature/users/ui/pages/Users";
import Cards from "../feature/cards/ui/pages/Cards";
import Setting from "../feature/setting/ui/pages/Setting";
import Dashboard from "../feature/dashboard/ui/pages/Dashboard";
import ProfilePage from "../feature/profile/ui/pages/profilePage";
import BalancePage from "../feature/balance/ui/pages/balancePage";

const AppRouter = () => {
  let router = createBrowserRouter([
    {
      path: "",
      element: <MainLayout />,
      children: [
        {
          path: "",
          element: <Dashboard />,
        },
        {
          path: "transactions",
          element: <Transitions />,
        },
        {
          path: "users",
          element: <UsersPage />,
        },
        {
          path: "cards",
          element: <Cards />,
        },
        {
          path: "settings",
          element: <Setting />,
        },
        {
          path: "profile",
          element: <ProfilePage />,
        },
        {
          path: "balance",
          element: <BalancePage />,
        },
      ],
    },
    {
      path: "/authlayout",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <LoginPage />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
