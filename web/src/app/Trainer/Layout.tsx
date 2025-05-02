import { Outlet } from "react-router-dom";
import { DashboardSidebar } from "./Layout/dashboard-sidebar";
import { DashboardHeader } from "./Layout/dashboard-header";
import Footer from "./Footer/page";
export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="flex flex-1">
        <DashboardSidebar />
        <main className="flex-1 p-6 md:p-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
