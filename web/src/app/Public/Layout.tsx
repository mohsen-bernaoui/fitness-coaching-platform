import { Header } from "./Header/header";
import Footer from "./Footer/page";
import { Outlet } from "react-router-dom";

const PublicRoutes = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default PublicRoutes;
