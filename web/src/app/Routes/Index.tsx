import { createBrowserRouter } from "react-router-dom";
import RequireRole from "./require-role";

import Public from "./Public-Routes";
import PublicLayout from "../Public/Layout";

import Trainer from "./Trainer-Routes";
import TrainerLayout from "../Trainer/Layout";

import Client from "./Client-Routes";
import ClientLayout from "../Client/Layout";

import Admin from "./Admin-Routes";
import AdminLayout from "../Admin/Layout";

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: Public,
  },
  {
    path: "/Client/*",
    element: (
      <RequireRole role="CLIENT">
        <ClientLayout />
      </RequireRole>
    ),
    children: Client,
  },
  {
    path: "/Trainer/*",
    element: (
      <RequireRole role="TRAINER">
        <TrainerLayout />
      </RequireRole>
    ),
    children: Trainer,
  },
  {
    path: "/Admin/*",
    element: (
      <RequireRole role="ADMIN">
        <AdminLayout />
      </RequireRole>
    ),
    children: Admin,
  },
]);
export default Routes;
