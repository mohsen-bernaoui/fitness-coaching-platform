import { count } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

interface ProgressDataProps {
  progressData: any[];
  isLoading: boolean;
}

export default function ProgressData({
  progressData,
  isLoading,
}: ProgressDataProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-[300px] w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-[100px]" />
          <Skeleton className="h-[100px]" />
          <Skeleton className="h-[100px]" />
        </div>
      </div>
    );
  }

  if (!progressData || progressData.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No progress data available yet</p>
        <p className="text-sm text-muted-foreground mt-2">
          Start logging your workouts, nutrition, and body metrics to see your
          progress
        </p>
      </div>
    );
  }

  // Prepare data for charts
  // Entries arrive newest first; charts read left to right.
  const oldestFirst = [...progressData].reverse();
  const weightData = oldestFirst
    .map((entry) => ({
      date: new Date(entry.Date).toLocaleDateString(),
      weight: entry.Weight,
    }))
    .filter((entry) => entry.weight);

  const bodyFatData = oldestFirst
    .map((entry) => ({
      date: new Date(entry.Date).toLocaleDateString(),
      bodyFat: entry.BodyFatPercentage,
    }))
    .filter((entry) => entry.bodyFat);

  const workoutData = oldestFirst.flatMap(
    (entry) =>
      entry.WorkoutProgress?.map((workout) => ({
        date: new Date(
          workout.CompletedExercises?.[0]?.DateCompleted || entry.Date
        ).toLocaleDateString(),
        workout: workout.CompletedExercises?.length || 0,
      })) || []
  );

  const nutritionData = oldestFirst.flatMap(
    (entry) =>
      entry.NutritionProgress?.map((nutrition) => ({
        date: new Date(nutrition.DateLogged || entry.Date).toLocaleDateString(),
        calories: nutrition.CaloriesConsumed || 0,
        water: nutrition.WaterIntake || 0,
      })) || []
  );

  return (
    <div className="space-y-6">
      <Tabs defaultValue="weight" className="space-y-4">
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="weight">Weight</TabsTrigger>
          <TabsTrigger value="bodyFat">Body Fat</TabsTrigger>
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
        </TabsList>

        <TabsContent value="weight">
          <Card>
            <CardHeader>
              <CardTitle>Weight Progress</CardTitle>
              <CardDescription>
                Track your weight changes over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {weightData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weightData}>
                      <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[(min: number) => Math.floor(min - 2), (max: number) => Math.ceil(max + 2)]} />
                      <Tooltip />
                      <Line type="linear" dataKey="weight" stroke="hsl(var(--chart-1))" strokeWidth={2.5} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      No weight data available
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bodyFat">
          <Card>
            <CardHeader>
              <CardTitle>Body Fat Progress</CardTitle>
              <CardDescription>
                Track your body fat percentage over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {bodyFatData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={bodyFatData}>
                      <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="linear"
                        dataKey="bodyFat"
                        stroke="hsl(var(--chart-2))" strokeWidth={2.5}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      No body fat data available
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workouts">
          <Card>
            <CardHeader>
              <CardTitle>Workout Progress</CardTitle>
              <CardDescription>Track your completed workouts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {workoutData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={workoutData}>
                      <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="linear"
                        dataKey="workout"
                        stroke="hsl(var(--chart-3))" strokeWidth={2.5}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      No workout data available
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nutrition">
          <Card>
            <CardHeader>
              <CardTitle>Nutrition Progress</CardTitle>
              <CardDescription>
                Track your calorie and water intake
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                {nutritionData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={nutritionData}>
                      <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Line
                        yAxisId="left"
                        type="linear"
                        dataKey="calories"
                        stroke="#ff7300"
                      />
                      <Line
                        yAxisId="right"
                        type="linear"
                        dataKey="water"
                        stroke="#0088fe"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">
                      No nutrition data available
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Entries</h2>
        <div className="space-y-4">
          {progressData.slice(0, 5).map((entry, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {new Date(entry.Date).toLocaleDateString()}
                </CardTitle>
                <CardDescription>
                  {formatDistanceToNow(new Date(entry.Date), {
                    addSuffix: true,
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {entry.Weight && (
                    <div>
                      <p className="text-sm text-muted-foreground">Weight</p>
                      <p className="font-medium">{entry.Weight} kg</p>
                    </div>
                  )}
                  {entry.BodyFatPercentage && (
                    <div>
                      <p className="text-sm text-muted-foreground">Body Fat</p>
                      <p className="font-medium">{entry.BodyFatPercentage}%</p>
                    </div>
                  )}
                  {entry.WorkoutProgress?.length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground">Workouts</p>
                      <p className="font-medium">
                        {entry.WorkoutProgress.length} logged
                      </p>
                    </div>
                  )}
                  {entry.NutritionProgress?.length > 0 && (
                    <div>
                      <p className="text-sm text-muted-foreground">Nutrition</p>
                      <p className="font-medium">
                        {count(entry.NutritionProgress?.length ?? 0, "meal")}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
