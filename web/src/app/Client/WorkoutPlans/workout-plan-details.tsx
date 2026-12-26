import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dumbbell, Clock, Timer } from "lucide-react";

interface Exercise {
  Name: string;
  Description: string;
  Sets: number;
  Reps: number;
  Duration: number;
  RestPeriod: number;
  VideoUrl?: string;
  ImageUrl?: string;
  MuscleGroups: string[];
}

interface WorkoutPlan {
  _id: string;
  Title: string;
  Description: string;
  DurationWeeks: number;
  Difficulty: string;
  Exercises: Exercise[];
}

interface WorkoutPlanDetailsProps {
  plan: WorkoutPlan;
}

export default function WorkoutPlanDetails({ plan }: WorkoutPlanDetailsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{plan.Title}</h2>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="outline">{plan.Difficulty}</Badge>
          <Badge variant="outline">{plan.DurationWeeks} weeks</Badge>
        </div>
        <p className="mt-4 text-muted-foreground">{plan.Description}</p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Exercises</h3>
        <div className="space-y-4">
          {plan.Exercises.map((exercise, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{exercise.Name}</CardTitle>
                <CardDescription>
                  {exercise.MuscleGroups.join(", ")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{exercise.Description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <div className="flex items-center">
                    <Dumbbell className="mr-2 h-4 w-4" />
                    <span>
                      {exercise.Sets} sets × {exercise.Reps} reps
                    </span>
                  </div>
                  {exercise.Duration > 0 && (
                    <div className="flex items-center">
                      <Clock className="mr-2 h-4 w-4" />
                      <span>{exercise.Duration}s</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <Timer className="mr-2 h-4 w-4" />
                    <span>{exercise.RestPeriod}s rest</span>
                  </div>
                </div>

                {exercise.ImageUrl && (
                  <div className="mt-4">
                    <img
                      src={exercise.ImageUrl || "/placeholder.svg"}
                      alt={exercise.Name}
                      className="rounded-md w-full max-h-48 object-cover"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
