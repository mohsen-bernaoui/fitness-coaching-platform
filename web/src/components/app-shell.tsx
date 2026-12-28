import { useState, type ComponentType } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Dumbbell, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSignOut } from "@/Hooks/Service/Commen/Use-Auth";
import { useToast } from "@/Hooks/UI/use-toast";

export type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }> };

/** The frame of a signed-in area: a sidebar on wide screens, the same links in a drawer on narrow ones. */
export default function AppShell({ items, role }: { items: NavItem[]; role: string }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const signOut = useSignOut();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut.mutateAsync();
      navigate("/");
    } catch {
      toast({ title: "Could not sign out", description: "Try again.", variant: "destructive" });
    }
  };

  const brand = (
    <Link to={items[0].to} className="flex items-center gap-2.5 px-2 text-lg font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <Dumbbell className="size-4" aria-hidden="true" />
      </span>
      FitConnect
    </Link>
  );

  const nav = (
    <nav aria-label={`${role} pages`} className="grid gap-1">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors [&>svg]:size-4 ${
              isActive
                ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground [&>svg]:text-sidebar-primary"
                : "text-sidebar-foreground hover:bg-sidebar-accent/60"
            }`
          }
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 space-y-7 bg-sidebar p-3 pt-5 text-sidebar-foreground md:block">
        {brand}
        {nav}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background px-4">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 space-y-7 border-sidebar-border bg-sidebar p-3 pt-5 text-sidebar-foreground" aria-describedby={undefined}>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              {brand}
              {nav}
            </SheetContent>
          </Sheet>
          <span className="ml-auto text-sm text-muted-foreground">{role}</span>
          <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </header>
        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
