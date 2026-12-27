import { ClipboardCheck, Dumbbell, LineChart, UserCircle, Users, Utensils } from "lucide-react";
import AppShell from "@/components/app-shell";

const PAGES = [
  { to: "/Trainer/Clients", label: "Clients", icon: Users },
  { to: "/Trainer/Workout-Plans", label: "Workout Plans", icon: Dumbbell },
  { to: "/Trainer/Meal-Plans", label: "Meal Plans", icon: Utensils },
  { to: "/Trainer/Progress-Tracking", label: "Progress Tracking", icon: LineChart },
  { to: "/Trainer/Check-Ins", label: "Check-ins", icon: ClipboardCheck },
  { to: "/Trainer/Profile", label: "Profile", icon: UserCircle },
];

export default function TrainerLayout() {
  return <AppShell items={PAGES} role="Trainer" />;
}
