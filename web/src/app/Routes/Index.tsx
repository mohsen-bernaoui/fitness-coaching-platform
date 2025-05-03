import { createBrowserRouter } from "react-router-dom";

import Public from "./Public-Routes";
import PublicLayout from "../Public/Layout";

import Trainer from "./Trainer-Routes";
import TrainerLayout from "../Trainer/Layout";

import Client from "./Client-Routes";
import ClientLayout from "../Client/Layout";

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: Public,
  },
  {
    path: "/Client/*",
    element: <ClientLayout />,
    children: Client,
  },
  {
    path: "/Trainer/*",
    element: <TrainerLayout />,
    children: Trainer,
  },
]);
export default Routes;
