import { count } from "@/lib/utils";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  useGetWorkoutPlans,
  useToggleWorkoutPlanStatus,
} from "@/Hooks/Service/Trainer/Use-WorkoutPlans";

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

interface WorkoutPlansListProps {
  limit?: number;
}

export function WorkoutPlansList({ limit }: WorkoutPlansListProps) {
  const { data: workoutPlansResponse, isLoading, error } = useGetWorkoutPlans();
  const togglePlanStatus = useToggleWorkoutPlanStatus();
  const [searchQuery, setSearchQuery] = useState("");

  // Safely access the workout plans array from the response
  const workoutPlans = workoutPlansResponse?.WorkoutPlan ?? [];

  // Filter workout plans based on search query
  const filteredPlans = workoutPlans.filter((plan: WorkoutPlan) =>
    plan.Title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Limit the number of plans shown if limit is provided
  const displayedPlans = limit ? filteredPlans.slice(0, limit) : filteredPlans;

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
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Workout Plans</CardTitle>
            <CardDescription>
              {limit
                ? "Your recent workout plans"
                : "Manage your workout plans"}
            </CardDescription>
          </div>
          {!limit && (
            <div className="relative">
              <input
                type="text"
                placeholder="Search plans..."
                className="w-full rounded-md border border-input px-3 py-2 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayedPlans.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No workout plans found
            </div>
          ) : (
            <div className="grid gap-4">
              {displayedPlans.map((plan: WorkoutPlan) => (
                <div
                  key={plan._id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-medium">{plan.Title}</h2>
                      <Badge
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
          {limit && workoutPlans.length > limit && (
            <div className="pt-2 text-center">
              <Button variant="outline" asChild>
                <Link to="/dashboard/workout-plans">View All Plans</Link>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
