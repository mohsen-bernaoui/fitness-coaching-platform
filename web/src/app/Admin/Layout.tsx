import { Sidebar } from "./Layout/sidebar";
import Header from "./Layout/header";
import { Outlet } from "react-router-dom";
import Footer from "./Footer/page";

const Layout = () => {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};
export default Layout;
