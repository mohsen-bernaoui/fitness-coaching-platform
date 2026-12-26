import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useGetWorkoutPlans } from "@/Hooks/Service/Trainer/Use-WorkoutPlans";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Edit } from "lucide-react";
import { WorkoutPlanClientAssignment } from "./workout-plan-client-assignment";

export function ViewWorkoutPlan() {
  const { planId } = useParams();
  const { data: workoutPlansResponse } = useGetWorkoutPlans();
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    if (workoutPlansResponse?.WorkoutPlan) {
      const foundPlan = workoutPlansResponse.WorkoutPlan.find(
        (p) => p._id === planId
      );
      if (foundPlan) {
        setPlan(foundPlan);
      }
    }
  }, [workoutPlansResponse, planId]);

  if (!plan) {
    return <div className="text-center py-8">Loading workout plan...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link to="/Trainer/Workout-Plans">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Plans
          </Link>
        </Button>
        <Button size="sm" asChild>
          <Link to={`/Trainer/Workout-Plans/Edit/${planId}`}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Plan
          </Link>
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">{plan.Title}</CardTitle>
                <div className="flex items-center gap-2 mt-2">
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
                  <Badge variant={plan.IsActive ? "success" : "destructive"}>
                    {plan.IsActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex flex-col items-center">
                  <span className="font-medium">{plan.DurationWeeks}</span>
                  <span>Weeks</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="font-medium">
                    {plan.Exercises?.length ?? 0}
                  </span>
                  <span>Exercises</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="font-medium">
                    {plan.AssignedTo?.length ?? 0}
                  </span>
                  <span>Clients</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{plan.Description}</p>
          </CardContent>
          <CardContent>
            <WorkoutPlanClientAssignment
              workoutPlanId={planId}
              workoutPlanTitle={plan.Title}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Exercises</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {plan.Exercises && plan.Exercises.length > 0 ? (
                plan.Exercises.map((exercise, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="font-medium text-lg">{exercise.Name}</h3>
                        {exercise.MuscleGroups &&
                          exercise.MuscleGroups.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {exercise.MuscleGroups.map((muscle, i) => (
                                <Badge
                                  key={i}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {muscle}
                                </Badge>
                              ))}
                            </div>
                          )}
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex flex-col items-center">
                          <span className="font-medium">{exercise.Sets}</span>
                          <span>Sets</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <span className="font-medium">{exercise.Reps}</span>
                          <span>Reps</span>
                        </div>
                        {exercise.Duration > 0 && (
                          <div className="flex flex-col items-center">
                            <span className="font-medium">
                              {exercise.Duration}s
                            </span>
                            <span>Duration</span>
                          </div>
                        )}
                        <div className="flex flex-col items-center">
                          <span className="font-medium">
                            {exercise.RestPeriod}s
                          </span>
                          <span>Rest</span>
                        </div>
                      </div>
                    </div>

                    {exercise.Description && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        {exercise.Description}
                      </p>
                    )}

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exercise.ImageUrl && (
                        <div>
                          <h4 className="text-sm font-medium mb-2">
                            Reference Image
                          </h4>
                          <img
                            src={exercise.ImageUrl ?? "/placeholder.svg"}
                            alt={exercise.Name}
                            className="rounded-md max-h-48 object-cover"
                          />
                        </div>
                      )}

                      {exercise.VideoUrl && (
                        <div>
                          <h4 className="text-sm font-medium mb-2">
                            Instruction Video
                          </h4>
                          <a
                            href={exercise.VideoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline text-sm"
                          >
                            Watch video instructions
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No exercises added to this plan yet
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
