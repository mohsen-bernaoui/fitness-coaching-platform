import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Utensils, PieChart as PieCharts, Droplets, Apple } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ProgressTrackingNutritionTabProps {
  tracking: any;
}

export const ProgressTrackingNutritionTab: React.FC<
  ProgressTrackingNutritionTabProps
> = ({ tracking }) => {
  const nutritionProgress = tracking.NutritionProgress ?? [];
  const hasNutritionData = nutritionProgress.length > 0;

  if (!hasNutritionData) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Nutrition Data Available</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No nutrition progress was recorded for this entry.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Calculate totals
  const totalCalories = nutritionProgress.reduce(
    (total: number, nutrition: any) =>
      total + (nutrition.CaloriesConsumed || 0),
    0
  );

  const totalWaterIntake = nutritionProgress.reduce(
    (total: number, nutrition: any) => total + (nutrition.WaterIntake || 0),
    0
  );

  const totalMeals = nutritionProgress.reduce(
    (total: number, nutrition: any) =>
      total + (nutrition.MealsConsumed?.length || 0),
    0
  );

  // Prepare data for charts
  const mealPlanNames = nutritionProgress.map(
    (nutrition: any) => nutrition.MealPlan.Title || "Unknown Meal Plan"
  );

  const caloriesData = nutritionProgress.map(
    (nutrition: any) => nutrition.CaloriesConsumed || 0
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Utensils className="h-4 w-4 text-primary" />
              Total Calories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalCalories}</div>
            <p className="text-xs text-muted-foreground">calories consumed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Droplets className="h-4 w-4 text-primary" />
              Water Intake
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalWaterIntake}</div>
            <p className="text-xs text-muted-foreground">milliliters</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Apple className="h-4 w-4 text-primary" />
              Total Meals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalMeals}</div>
            <p className="text-xs text-muted-foreground">meals consumed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieCharts className="h-5 w-5 text-primary" />
            Calorie Distribution by Meal Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          {mealPlanNames.length > 0 &&
          caloriesData.some((calories: number) => calories > 0) ? (
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mealPlanNames.map((name, index) => ({
                      name,
                      value: caloriesData[index] || 0,
                    }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="hsl(var(--chart-1))"
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {mealPlanNames.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          [
                            "rgba(255, 99, 132, 0.7)",
                            "rgba(54, 162, 235, 0.7)",
                            "rgba(255, 206, 86, 0.7)",
                            "rgba(75, 192, 192, 0.7)",
                            "rgba(153, 102, 255, 0.7)",
                          ][index % 5]
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value} calories`, "Calories"]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-[300px] items-center justify-center">
              <p className="text-center text-sm text-muted-foreground">
                No calorie data available for charting
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5 text-primary" />
            Meal Plan Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {nutritionProgress.map((nutrition: any, nutritionIndex: number) => (
              <div key={nutritionIndex} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">
                    {nutrition.MealPlan.Title ||
                      `Meal Plan ${nutritionIndex + 1}`}
                  </h3>
                  <div className="flex items-center gap-2">
                    {nutrition.CaloriesConsumed && (
                      <Badge variant="outline">
                        {nutrition.CaloriesConsumed} calories
                      </Badge>
                    )}
                    {nutrition.WaterIntake && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Droplets className="h-3 w-3" />
                        {nutrition.WaterIntake} ml
                      </Badge>
                    )}
                  </div>
                </div>

                {nutrition.DateLogged && (
                  <p className="text-sm text-muted-foreground">
                    Logged on{" "}
                    {new Date(nutrition.DateLogged).toLocaleDateString()}
                  </p>
                )}

                {nutrition.MealsConsumed &&
                nutrition.MealsConsumed.length > 0 ? (
                  <div className="rounded-md border">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="p-3 text-left font-medium">Meal</th>
                          <th className="p-3 text-center font-medium">
                            Portion
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {nutrition.MealsConsumed.map(
                          (meal: any, mealIndex: number) => (
                            <tr key={mealIndex} className="border-b">
                              <td className="p-3 font-medium">
                                {meal.MealName || `Meal ${mealIndex + 1}`}
                              </td>
                              <td className="p-3 text-center">
                                {meal.Portion || 1}x
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No meal details available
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
