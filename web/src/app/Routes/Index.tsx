import { createBrowserRouter } from "react-router-dom";

import Public from "./Public-Routes";
import PublicLayout from "../Public/Layout";

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: Public,
  },
]);
export default Routes;
