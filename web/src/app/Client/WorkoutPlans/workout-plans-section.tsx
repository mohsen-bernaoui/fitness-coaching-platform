import { count } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";


import { useState } from "react";
import {
  useGetWorkoutPlans,
  useGetWorkoutPlanDetails,
} from "@/Hooks/Service/Client/Use-ClientPlan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dumbbell, ArrowLeft } from "lucide-react";
import WorkoutPlanDetails from "./workout-plan-details";
import { Skeleton } from "@/components/ui/skeleton";

export default function WorkoutPlansSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const { data: workoutPlans, isLoading, error } = useGetWorkoutPlans();
  const { data: planDetails, isLoading: isLoadingDetails } =
    useGetWorkoutPlanDetails(selectedPlanId);

  if (error) {
    return <div className="text-red-500">Failed to load workout plans</div>;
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
        <WorkoutPlanDetails plan={planDetails.WorkoutPlan} />
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-5 text-2xl font-bold tracking-tight">Your Workout Plans</h1>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-xl" />
      ) : workoutPlans?.WorkoutPlans?.length ? (
        <div className="flex flex-col gap-6">
          {workoutPlans.WorkoutPlans.map((plan) => (
            <Card key={plan._id} className="overflow-hidden">
              <CardHeader className="flex flex-col gap-3 space-y-0 border-b bg-secondary/50 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-1.5">
                  <CardTitle className="text-xl">{plan.Title}</CardTitle>
                  {plan.Description && (
                    <CardDescription className="max-w-prose">{plan.Description}</CardDescription>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="outline" className="bg-card capitalize">{plan.Difficulty}</Badge>
                    <Badge variant="outline" className="bg-card">{plan.DurationWeeks} weeks</Badge>
                    <Badge variant="outline" className="bg-card">{count(plan.Exercises?.length ?? 0, "exercise")}</Badge>
                  </div>
                </div>
                <Button variant="outline" className="bg-card" onClick={() => setSelectedPlanId(plan._id)}>
                  View Details
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <ol className="divide-y">
                  {plan.Exercises?.map((exercise, index) => (
                    <li key={index} className="flex items-center gap-4 px-6 py-4">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-hidden="true">
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{exercise.Name}</span>
                        <span className="block text-sm text-muted-foreground">
                          {exercise.MuscleGroups?.join(", ") || exercise.Description}
                        </span>
                      </span>
                      <span className="text-right tabular-nums">
                        <span className="block text-lg font-bold leading-tight">
                          {exercise.Sets ? `${exercise.Sets} × ${exercise.Reps}` : `${exercise.Duration ?? 0} min`}
                        </span>
                        {exercise.RestPeriod ? (
                          <span className="block text-xs text-muted-foreground">{exercise.RestPeriod} s rest</span>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <Dumbbell className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="font-medium">No workout plan yet</p>
            <p className="text-sm text-muted-foreground">Your coach's plan appears here as soon as it is assigned.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
