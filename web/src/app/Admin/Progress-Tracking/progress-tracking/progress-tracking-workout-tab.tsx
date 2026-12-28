import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dumbbell, BarChart as BarCharts, Clock, Weight, Repeat } from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ProgressTrackingWorkoutTabProps {
  tracking: any;
}

export const ProgressTrackingWorkoutTab: React.FC<
  ProgressTrackingWorkoutTabProps
> = ({ tracking }) => {
  const workoutProgress = tracking.WorkoutProgress ?? [];
  const hasWorkoutData = workoutProgress.length > 0;

  if (!hasWorkoutData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Workout Data Available</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No workout progress was recorded for this entry.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Calculate total exercises, sets, and reps
  const totalExercises = workoutProgress.reduce(
    (total: number, workout: any) =>
      total + (workout.CompletedExercises?.length || 0),
    0
  );

  const totalSets = workoutProgress.reduce((total: number, workout: any) => {
    return (
      total +
      (workout.CompletedExercises?.reduce(
        (setTotal: number, exercise: any) =>
          setTotal + (exercise.SetsCompleted || 0),
        0
      ) || 0)
    );
  }, 0);

  const totalReps = workoutProgress.reduce((total: number, workout: any) => {
    return (
      total +
      (workout.CompletedExercises?.reduce(
        (repTotal: number, exercise: any) =>
          repTotal + (exercise.RepsCompleted || 0),
        0
      ) || 0)
    );
  }, 0);

  // Prepare data for charts
  const exerciseNames = workoutProgress.flatMap((workout: any) =>
    (workout.CompletedExercises || []).map(
      (exercise: any) => exercise.ExerciseName || "Unknown Exercise"
    )
  );

  const weightData = workoutProgress.flatMap((workout: any) =>
    (workout.CompletedExercises || []).map(
      (exercise: any) => exercise.WeightUsed || 0
    )
  );

  const repsData = workoutProgress.flatMap((workout: any) =>
    (workout.CompletedExercises || []).map(
      (exercise: any) => exercise.RepsCompleted || 0
    )
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Dumbbell className="h-4 w-4 text-primary" />
              Total Exercises
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalExercises}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Repeat className="h-4 w-4 text-primary" />
              Total Sets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalSets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="h-4 w-4 text-primary" />
              Total Reps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalReps}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarCharts className="h-5 w-5 text-primary" />
            Exercise Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          {exerciseNames.length > 0 ? (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={exerciseNames.slice(0, 10).map((name, index) => ({
                    name,
                    weight: weightData[index] || 0,
                    reps: repsData[index] || 0,
                  }))}
                  margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" />
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    stroke="hsl(var(--chart-1))" strokeWidth={2.5}
                    label={{
                      value: "Weight (kg)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--chart-2))" strokeWidth={2.5}
                    label={{
                      value: "Reps",
                      angle: 90,
                      position: "insideRight",
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    yAxisId="left"
                    dataKey="weight"
                    name="Weight (kg)"
                    fill="hsl(var(--chart-1))"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    yAxisId="right"
                    dataKey="reps"
                    name="Reps"
                    fill="hsl(var(--chart-2))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[300px] items-center justify-center">
              <p className="text-center text-sm text-muted-foreground">
                No exercise data available for charting
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Weight className="h-5 w-5 text-primary" />
            Workout Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {workoutProgress.map((workout: any, workoutIndex: number) => (
              <div key={workoutIndex} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">
                    {workout.WorkoutPlan.Title ||
                      `Workout Plan ${workoutIndex + 1}`}
                  </h3>
                  <Badge variant="outline">
                    {workout.CompletedExercises?.length || 0} exercises
                  </Badge>
                </div>

                {workout.CompletedExercises &&
                workout.CompletedExercises.length > 0 ? (
                  <div className="rounded-md border">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="p-3 text-left font-medium">
                            Exercise
                          </th>
                          <th className="p-3 text-center font-medium">Sets</th>
                          <th className="p-3 text-center font-medium">Reps</th>
                          <th className="p-3 text-center font-medium">
                            Weight
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {workout.CompletedExercises.map(
                          (exercise: any, exerciseIndex: number) => (
                            <tr key={exerciseIndex} className="border-b">
                              <td className="p-3 font-medium">
                                {exercise.ExerciseName ||
                                  `Exercise ${exerciseIndex + 1}`}
                              </td>
                              <td className="p-3 text-center">
                                {exercise.SetsCompleted || 0}
                              </td>
                              <td className="p-3 text-center">
                                {exercise.RepsCompleted || 0}
                              </td>
                              <td className="p-3 text-center">
                                {exercise.WeightUsed || 0} kg
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No exercise details available
                  </p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
