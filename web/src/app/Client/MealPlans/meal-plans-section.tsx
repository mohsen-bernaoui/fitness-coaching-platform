

import { useState } from "react";
import {
  useGetMealPlans,
  useGetMealPlanDetails,
} from "@/Hooks/Service/Client/Use-ClientPlan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Utensils } from "lucide-react";
import MealPlanDetails from "./meal-plan-details";
import { Skeleton } from "@/components/ui/skeleton";

export default function MealPlansSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const { data: mealPlans, isLoading, error } = useGetMealPlans();
  const { data: planDetails, isLoading: isLoadingDetails } =
    useGetMealPlanDetails(selectedPlanId);

  if (error) {
    return <div className="text-red-500">Failed to load meal plans</div>;
  }

  if (selectedPlanId && planDetails) {
    return (
      <div>
        <Button
          variant="ghost"
          onClick={() => setSelectedPlanId(null)}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to plans
        </Button>
        <MealPlanDetails plan={planDetails.MealPlan} />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Meal Plans</h2>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="overflow-hidden">
              <CardHeader className="pb-2">
                <Skeleton className="h-5 w-1/2 mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-9 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : mealPlans?.MealPlans?.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mealPlans.MealPlans.map((plan) => (
            <Card key={plan._id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{plan.Title}</CardTitle>
                <CardDescription>
                  {plan.DurationDays} days • {plan.TotalCalories} calories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {plan.Description ?? "No description provided"}
                </p>
                <div className="mt-2 flex items-center text-xs text-muted-foreground">
                  <Utensils className="mr-1 h-3 w-3" />
                  <span>{plan.Meals?.length ?? 0} meals</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => setSelectedPlanId(plan._id)}
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No meal plans assigned yet</p>
        </div>
      )}
    </div>
  );
}
