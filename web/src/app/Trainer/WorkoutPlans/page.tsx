import { WorkoutPlansList } from "./WorkoutPlans/workout-plans-list";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function WorkoutPlansPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Workout Plans</h1>
        <Button asChild>
          <Link to="/Trainer/Workout-Plans/Create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Plan
          </Link>
        </Button>
      </div>
      <WorkoutPlansList />
    </div>
  );
}
