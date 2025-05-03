import { Link, useLocation } from "react-router-dom";
import { Users, Dumbbell, Utensils, LineChart, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const sidebarItems = [
  {
    title: "Clients",
    href: "/Trainer/Clients",
    icon: Users,
  },
  {
    title: "Workout Plans",
    href: "/Trainer/Workout-Plans",
    icon: Dumbbell,
  },
  {
    title: "Meal Plans",
    href: "/Trainer/Meal-Plans",
    icon: Utensils,
  },
  {
    title: "Progress Tracking",
    href: "/Trainer/Progress-Tracking",
    icon: LineChart,
  },
];

export function DashboardSidebar() {
  const location = useLocation();
  const pathname = location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderNavItems = () => (
    <nav className="grid gap-1">
      {sidebarItems.map((item) => (
        <Button
          key={item.href}
          variant={pathname === item.href ? "secondary" : "ghost"}
          className={cn(
            "justify-start",
            pathname === item.href && "bg-gray-100 font-medium"
          )}
          asChild
          onClick={() => setMobileOpen(false)}
        >
          <Link to={item.href}>
            <item.icon className="mr-2 h-5 w-5" />
            {item.title}
          </Link>
        </Button>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Menu Button (shown on small screens) */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-14 w-14 shadow-lg"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <div className="flex h-full flex-col gap-2 p-4">
              <div className="flex h-14 items-center border-b px-4 font-semibold">
                FitTrainer Pro
              </div>
              <div className="flex-1 py-2">{renderNavItems()}</div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar (shown on medium+ screens) */}
      <div className="hidden border-r bg-gray-50/40 md:block md:w-64 lg:w-72">
        <div className="flex h-full flex-col gap-2 p-4">
          <div className="flex h-14 items-center border-b px-4 font-semibold">
            FitTrainer Pro
          </div>
          <div className="flex-1 py-2">{renderNavItems()}</div>
        </div>
      </div>
    </>
  );
}
