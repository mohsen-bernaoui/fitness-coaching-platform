import { count } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";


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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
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
      <h1 className="mb-5 text-2xl font-bold tracking-tight">Your Meal Plans</h1>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-xl" />
      ) : mealPlans?.MealPlans?.length ? (
        <div className="flex flex-col gap-6">
          {mealPlans.MealPlans.map((plan) => (
            <Card key={plan._id} className="overflow-hidden">
              <CardHeader className="flex flex-col gap-3 space-y-0 border-b bg-secondary/50 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-1.5">
                  <CardTitle className="text-xl">{plan.Title}</CardTitle>
                  {plan.Description && (
                    <CardDescription className="max-w-prose">{plan.Description}</CardDescription>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="outline" className="bg-card">{plan.TotalCalories} kcal a day</Badge>
                    <Badge variant="outline" className="bg-card">{plan.DurationDays} days</Badge>
                    <Badge variant="outline" className="bg-card">{count(plan.Meals?.length ?? 0, "meal")}</Badge>
                  </div>
                </div>
                <Button variant="outline" className="bg-card" onClick={() => setSelectedPlanId(plan._id)}>
                  View Details
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <ul className="divide-y">
                  {plan.Meals?.map((meal, index) => (
                    <li key={index} className="flex items-center gap-4 px-6 py-4">
                      <span className="w-20 shrink-0 text-sm font-semibold capitalize text-primary">{meal.MealType}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{meal.Name}</span>
                        <span className="block text-sm text-muted-foreground tabular-nums">
                          {([["Protein", meal.Protein], ["Carbs", meal.Carbs], ["Fats", meal.Fats]] as const)
                            .filter(([, grams]) => grams != null)
                            .map(([name, grams]) => `${name} ${grams} g`)
                            .join(" · ")}
                        </span>
                      </span>
                      <span className="text-right text-lg font-bold tabular-nums">
                        {meal.Calories ?? 0}
                        <span className="block text-xs font-normal text-muted-foreground">kcal</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <p className="font-medium">No meal plan yet</p>
            <p className="text-sm text-muted-foreground">Your coach's meal plan appears here as soon as it is assigned.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
