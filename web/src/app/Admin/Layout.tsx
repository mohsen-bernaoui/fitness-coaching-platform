import { BarChart3, Dumbbell, LineChart, UserCog, Users, Utensils } from "lucide-react";
import AppShell from "@/components/app-shell";

const PAGES = [
  { to: "/Admin/Dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/Admin/Clients", label: "Clients", icon: Users },
  { to: "/Admin/Trainers", label: "Trainers", icon: UserCog },
  { to: "/Admin/Workout-Plans", label: "Workout Plans", icon: Dumbbell },
  { to: "/Admin/Meal-Plans", label: "Meal Plans", icon: Utensils },
  { to: "/Admin/Progress-Tracking", label: "Progress Tracking", icon: LineChart },
];

export default function AdminLayout() {
  return <AppShell items={PAGES} role="Administrator" />;
}
