import { count } from "@/lib/utils";
import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Activity, Droplets, Utensils, Dumbbell, Heart } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface ProgressTrackingOverviewTabProps {
  tracking: any;
}

export const ProgressTrackingOverviewTab: React.FC<
  ProgressTrackingOverviewTabProps
> = ({ tracking }) => {
  const getMoodEmoji = (mood?: string) => {
    switch (mood) {
      case "excellent":
        return "😁";
      case "good":
        return "🙂";
      case "neutral":
        return "😐";
      case "poor":
        return "🙁";
      case "terrible":
        return "😞";
      default:
        return "❓";
    }
  };

  const hasWorkoutData =
    tracking.WorkoutProgress && tracking.WorkoutProgress.length > 0;
  const hasNutritionData =
    tracking.NutritionProgress && tracking.NutritionProgress.length > 0;
  const hasBodyMeasurements =
    tracking.BodyMeasurements &&
    (tracking.BodyMeasurements.Chest ||
      tracking.BodyMeasurements.Waist ||
      tracking.BodyMeasurements.Hips ||
      tracking.BodyMeasurements.Arms ||
      tracking.BodyMeasurements.Thighs);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Progress Summary
          </CardTitle>
          <CardDescription>
            Overview of client's progress tracking data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Physical Metrics
              </h4>
              <div className="grid gap-4">
                {tracking.Weight && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Weight</span>
                    <Badge variant="outline">{tracking.Weight} kg</Badge>
                  </div>
                )}
                {tracking.BodyFatPercentage && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Body Fat</span>
                    <Badge variant="outline">
                      {tracking.BodyFatPercentage}%
                    </Badge>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Wellbeing
              </h4>
              <div className="grid gap-4">
                {tracking.Mood && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Mood</span>
                    <div className="flex items-center gap-1">
                      <span className="text-xl">
                        {getMoodEmoji(tracking.Mood)}
                      </span>
                      <Badge variant="outline" className="capitalize">
                        {tracking.Mood}
                      </Badge>
                    </div>
                  </div>
                )}
                {tracking.EnergyLevel && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Energy Level</span>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-primary"
                          style={{
                            width: `${(tracking.EnergyLevel / 10) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">
                        {tracking.EnergyLevel}/10
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-muted-foreground">
                Progress Data
              </h4>
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Workout Data</span>
                  <Badge variant={hasWorkoutData ? "default" : "secondary"}>
                    {hasWorkoutData ? "Available" : "Not Available"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Nutrition Data</span>
                  <Badge variant={hasNutritionData ? "default" : "secondary"}>
                    {hasNutritionData ? "Available" : "Not Available"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Body Measurements</span>
                  <Badge
                    variant={hasBodyMeasurements ? "default" : "secondary"}
                  >
                    {hasBodyMeasurements ? "Available" : "Not Available"}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {tracking.Notes && (
            <>
              <Separator className="my-4" />
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-muted-foreground">
                  Notes
                </h4>
                <p className="text-sm">{tracking.Notes}</p>
              </div>
            </>
          )}

          {tracking.Photos && tracking.Photos.length > 0 && (
            <>
              <Separator className="my-4" />
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-muted-foreground">
                  Progress Photos
                </h4>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {tracking.Photos.map((photo: string, index: number) => (
                    <div
                      key={index}
                      className="aspect-square overflow-hidden rounded-md"
                    >
                      <img
                        src={photo || "/placeholder.svg"}
                        alt={`Progress photo ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {hasBodyMeasurements && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              Body Measurements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[240px] w-full">
              {hasBodyMeasurements && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-primary" />
                      Body Measurements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[240px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            {
                              name: "Chest",
                              value: tracking.BodyMeasurements?.Chest || 0,
                            },
                            {
                              name: "Waist",
                              value: tracking.BodyMeasurements?.Waist || 0,
                            },
                            {
                              name: "Hips",
                              value: tracking.BodyMeasurements?.Hips || 0,
                            },
                            {
                              name: "Arms",
                              value: tracking.BodyMeasurements?.Arms || 0,
                            },
                            {
                              name: "Thighs",
                              value: tracking.BodyMeasurements?.Thighs || 0,
                            },
                          ]}
                        >
                          <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="name" />
                          <YAxis
                            label={{
                              value: "Centimeters",
                              angle: -90,
                              position: "insideLeft",
                            }}
                          />
                          <Tooltip />
                          <Bar
                            dataKey="value"
                            fill="hsl(var(--primary))"
                            radius={[4, 4, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-primary" />
            Workout Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!hasWorkoutData ? (
            <div className="flex h-[240px] items-center justify-center">
              <p className="text-center text-sm text-muted-foreground">
                No workout data available
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border p-3">
                  <div className="text-2xl font-bold">
                    {tracking.WorkoutProgress.reduce(
                      (total: number, workout: any) =>
                        total + (workout.CompletedExercises?.length || 0),
                      0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Exercises Completed
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="text-2xl font-bold">
                    {tracking.WorkoutProgress.length}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Workout Plans
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Workout Plans</h4>
                <ul className="space-y-2">
                  {tracking.WorkoutProgress.map(
                    (workout: any, index: number) => (
                      <li key={index} className="rounded-md border p-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {workout.WorkoutPlan.Title ||
                              `Workout Plan ${index + 1}`}
                          </span>
                          <Badge variant="outline">
                            {count(workout.CompletedExercises?.length ?? 0, "exercise")}
                          </Badge>
                        </div>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5 text-primary" />
            Nutrition Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!hasNutritionData ? (
            <div className="flex h-[240px] items-center justify-center">
              <p className="text-center text-sm text-muted-foreground">
                No nutrition data available
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border p-3">
                  <div className="text-2xl font-bold">
                    {tracking.NutritionProgress.reduce(
                      (total: number, nutrition: any) =>
                        total + (nutrition.CaloriesConsumed || 0),
                      0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Total Calories
                  </div>
                </div>
                <div className="rounded-lg border p-3">
                  <div className="flex items-center gap-1">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span className="text-2xl font-bold">
                      {tracking.NutritionProgress.reduce(
                        (total: number, nutrition: any) =>
                          total + (nutrition.WaterIntake || 0),
                        0
                      )}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Water Intake (ml)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Meal Plans</h4>
                <ul className="space-y-2">
                  {tracking.NutritionProgress.map(
                    (nutrition: any, index: number) => (
                      <li key={index} className="rounded-md border p-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {nutrition.MealPlan.Title ||
                              `Meal Plan ${index + 1}`}
                          </span>
                          <Badge variant="outline">
                            {count(nutrition.MealsConsumed?.length ?? 0, "meal")}
                          </Badge>
                        </div>
                        {nutrition.CaloriesConsumed && (
                          <div className="mt-1 text-xs text-muted-foreground">
                            {nutrition.CaloriesConsumed} calories consumed
                          </div>
                        )}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
