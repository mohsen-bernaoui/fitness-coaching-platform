import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { ClipboardCheck, Dumbbell, LineChart, LogOut, User, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useClientProfileQuery } from "@/Hooks/Service/Client/Use-Profile";
import { useSignOut } from "@/Hooks/Service/Commen/Use-Auth";
import { useToast } from "@/Hooks/UI/use-toast";

const PAGES = [
  { to: "/Client/Workout-Plans", label: "Workouts", icon: Dumbbell },
  { to: "/Client/Meal-Plans", label: "Meals", icon: Utensils },
  { to: "/Client/Progress", label: "Progress", icon: LineChart },
  { to: "/Client/Check-In", label: "Check-in", icon: ClipboardCheck },
  { to: "/Client/Profile", label: "Profile", icon: User },
];

export default function ClientLayout() {
  const { data: profileData } = useClientProfileQuery();
  const { toast } = useToast();
  const navigate = useNavigate();
  const signOut = useSignOut();
  const firstName: string | undefined = profileData?.UserInformation?.FirstName;

  const handleLogout = async () => {
    try {
      await signOut.mutateAsync();
      navigate("/");
    } catch {
      toast({ title: "Could not sign out", description: "Try again.", variant: "destructive" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/40">
      <header className="sticky top-0 z-10 bg-sidebar text-sidebar-foreground">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
          <Link to="/Client/Workout-Plans" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-sidebar-accent-foreground">
            <span className="grid size-8 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Dumbbell className="size-4" aria-hidden="true" />
            </span>
            FitConnect
          </Link>
          <div className="flex items-center gap-2">
            {firstName && <span className="text-sm">{firstName}</span>}
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Sign out</span>
            </Button>
          </div>
        </div>
        <nav aria-label="Your pages" className="mx-auto flex max-w-5xl gap-1 px-2">
          {PAGES.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center justify-center gap-1 border-b-2 px-1 py-2 text-xs font-medium sm:flex-none sm:flex-row sm:gap-2 sm:px-3 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border-sidebar-primary text-sidebar-accent-foreground"
                    : "border-transparent hover:text-sidebar-accent-foreground"
                }`
              }
            >
              <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
