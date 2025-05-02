import { Link, useLocation } from "react-router-dom";
import { Users, Dumbbell, Utensils, LineChart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
    href: "/Trainer/Progress-Tracking", // You'll need a matching route if this is intended to work.
    icon: LineChart,
  },
];

export function DashboardSidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <div className="hidden border-r bg-gray-50/40 md:block md:w-64 lg:w-72">
      <div className="flex h-full flex-col gap-2 p-4">
        <div className="flex h-14 items-center border-b px-4 font-semibold">
          FitTrainer Pro
        </div>
        <div className="flex-1 py-2">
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
              >
                <Link to={item.href}>
                  <item.icon className="mr-2 h-5 w-5" />
                  {item.title}
                </Link>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
