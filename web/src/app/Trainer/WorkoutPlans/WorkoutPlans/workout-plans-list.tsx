import { count } from "@/lib/utils";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  useGetWorkoutPlans,
  useToggleWorkoutPlanStatus,
} from "@/Hooks/Service/Trainer/Use-WorkoutPlans";
import { Input } from "@/components/ui/input";

// Define the WorkoutPlan type based on your schema
interface WorkoutPlan {
  _id: string;
  Title: string;
  Description: string;
  CreatedBy: string;
  AssignedTo: string[];
  DurationWeeks: number;
  Difficulty: "beginner" | "intermediate" | "advanced";
  Exercises: Array<{
    Name: string;
    Description: string;
    Sets: number;
    Reps: number;
    Duration: number;
    RestPeriod: number;
    VideoUrl: string;
    ImageUrl: string;
    MuscleGroups: string[];
  }>;
  IsPublic: boolean;
  IsActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export function WorkoutPlansList() {
  const { data: workoutPlansResponse, isLoading, error } = useGetWorkoutPlans();
  const togglePlanStatus = useToggleWorkoutPlanStatus();
  const [searchQuery, setSearchQuery] = useState("");

  // Safely access the workout plans array from the response
  const workoutPlans = workoutPlansResponse?.WorkoutPlan ?? [];

  // Filter workout plans based on search query
  const filteredPlans = workoutPlans.filter((plan: WorkoutPlan) =>
    plan.Title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleStatus = (planId: string) => {
    togglePlanStatus.mutate(planId);
  };

  if (isLoading) {
    return <div className="text-center py-4">Loading workout plans...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">
        Error loading workout plans
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
          <Input
            type="search"
            aria-label="Search plans"
            placeholder="Search plans..."
            className="max-w-xs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredPlans.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No workout plans found
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredPlans.map((plan: WorkoutPlan) => (
                <div
                  key={plan._id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-medium">{plan.Title}</h2>
                      <Badge
                        className="capitalize"
                        variant={
                          plan.Difficulty === "beginner"
                            ? "outline"
                            : plan.Difficulty === "intermediate"
                            ? "secondary"
                            : "default"
                        }
                      >
                        {plan.Difficulty}
                      </Badge>
                      {plan.IsPublic && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 hover:bg-blue-50"
                        >
                          Public
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {plan.Description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{plan.DurationWeeks} weeks</span>
                      <span>•</span>
                      <span>{count(plan.Exercises?.length ?? 0, "exercise")}</span>
                      <span>•</span>
                      <span>{count(plan.AssignedTo?.length ?? 0, "client")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <label className="flex cursor-pointer items-center gap-2 py-1">
                      <Switch
                        checked={plan.IsActive}
                        aria-label={`${plan.Title} is active`}
                        onCheckedChange={() => handleToggleStatus(plan._id)}
                      />
                      <span className="text-sm">
                        {plan.IsActive ? "Active" : "Inactive"}
                      </span>
                    </label>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/Trainer/Workout-Plans/Edit/${plan._id}`}>
                        Edit
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/Trainer/Workout-Plans/View/${plan._id}`}>
                        View
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
