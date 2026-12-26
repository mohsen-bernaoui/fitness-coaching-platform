import Header from "./Header/header";
import { Outlet } from "react-router-dom";

const PublicRoutes = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default PublicRoutes;