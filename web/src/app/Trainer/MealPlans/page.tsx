import { MealPlansList } from "./Meals/meal-plans-list";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {Link} from "react-router-dom";

export default function MealPlansPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Meal Plans</h1>
        <Button asChild>
          <Link to="/Trainer/Meal-Plans/Create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Plan
          </Link>
        </Button>
      </div>
      <MealPlansList />
    </div>
  );
}
