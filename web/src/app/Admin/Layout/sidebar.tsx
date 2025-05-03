import type React from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  Users,
  UserCog,
  Dumbbell,
  Utensils,
  LineChart,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/Hooks/UI/use-mobile";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({
  icon,
  label,
  href,
  active,
  onClick,
}) => {
  return (
    <Link
      to={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent",
        active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
      )}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

// Navigation items configuration
const NAV_ITEMS = [
  {
    icon: <BarChart3 className="h-4 w-4" />,
    label: "Dashboard",
    href: "/Admin/Dashboard",
  },
  {
    icon: <UserCog className="h-4 w-4" />,
    label: "Clients",
    href: "/Admin/Clients",
  },
  {
    icon: <UserCog className="h-4 w-4" />,
    label: "Trainers",
    href: "/Admin/Trainers",
  },
  {
    icon: <Dumbbell className="h-4 w-4" />,
    label: "Workout Plans",
    href: "/Admin/Workout-Plans",
  },
  {
    icon: <Utensils className="h-4 w-4" />,
    label: "Meal Plans",
    href: "/Admin/Meal-Plans",
  },
  {
    icon: <LineChart className="h-4 w-4" />,
    label: "Progress Tracking",
    href: "/Admin/progress-tracking",
  },
  {
    icon: <Settings className="h-4 w-4" />,
    label: "Settings",
    href: "/Admin/settings",
  },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  const isActive = (path: string) => location.pathname === path;

  const sidebarContent = (
    <>
      <div className="px-3 py-4">
        <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
          Fitness Admin
        </h2>
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              icon={item.icon}
              label={item.label}
              href={item.href}
              active={isActive(item.href)}
              onClick={closeSidebar}
            />
          ))}
        </div>
      </div>
    </>
  );

  return (
    <>
      {isMobile && (
        <Button
          variant="ghost"
          size="icon"
          className="fixed left-4 top-4 z-50 md:hidden"
          onClick={toggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}

      {isMobile ? (
        <div
          className={cn(
            "fixed inset-0 z-40 transform bg-background transition-transform duration-300 ease-in-out",
            isOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
              <h2 className="text-lg font-semibold">Fitness Admin</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="md:hidden"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            {sidebarContent}
          </div>
        </div>
      ) : (
        <div className="hidden w-64 flex-shrink-0 border-r md:block">
          {sidebarContent}
        </div>
      )}
    </>
  );
};
