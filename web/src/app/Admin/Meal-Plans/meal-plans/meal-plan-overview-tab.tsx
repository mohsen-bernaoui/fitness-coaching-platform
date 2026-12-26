import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Users, Utensils, Clock } from "lucide-react"

interface MacrosChartProps {
  protein: number
  carbs: number
  fats: number
}

const MacrosChart: React.FC<MacrosChartProps> = ({ protein, carbs, fats }) => {
  const total = protein + carbs + fats

  if (total === 0) {
    return <div className="text-center text-muted-foreground text-sm">No macronutrient data available</div>
  }

  const proteinPercentage = Math.round((protein / total) * 100)
  const carbsPercentage = Math.round((carbs / total) * 100)
  const fatsPercentage = Math.round((fats / total) * 100)

  return (
    <div className="space-y-4">
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
        <div className="bg-blue-500 h-full" style={{ width: `${proteinPercentage}%` }}></div>
        <div className="bg-green-500 h-full" style={{ width: `${carbsPercentage}%` }}></div>
        <div className="bg-yellow-500 h-full" style={{ width: `${fatsPercentage}%` }}></div>
      </div>
      <div className="flex justify-between text-xs">
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded-full bg-blue-500"></div>
          <span>
            Protein: {protein}g ({proteinPercentage}%)
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
          <span>
            Carbs: {carbs}g ({carbsPercentage}%)
          </span>
        </div>
        <div className="flex items-center gap-1">
          <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
          <span>
            Fats: {fats}g ({fatsPercentage}%)
          </span>
        </div>
      </div>
    </div>
  )
}

interface MealPlanOverviewTabProps {
  plan: any
}

export const MealPlanOverviewTab: React.FC<MealPlanOverviewTabProps> = ({ plan }) => {
  // Calculate meal type distribution
  const mealTypes = {
    breakfast: 0,
    lunch: 0,
    dinner: 0,
    snack: 0,
  }

  plan.Meals?.forEach((meal: any) => {
    if (meal.MealType && mealTypes[meal.MealType] !== undefined) {
      mealTypes[meal.MealType]++
    }
  })

  // Calculate total preparation time
  const totalPrepTime =
    plan.Meals?.reduce((total: number, meal: any) => {
      return total + (meal.PreparationTime || 0)
    }, 0) || 0

  // Get average calories per meal
  const avgCaloriesPerMeal = plan.Meals?.length ? Math.round((plan.TotalCalories || 0) / plan.Meals.length) : 0

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Duration</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.DurationDays || 0} days</div>
            <p className="text-xs text-muted-foreground">
              {plan.DurationDays ? `${Math.ceil(plan.DurationDays / 7)} weeks total` : "No duration specified"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Meals</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.Meals?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              {plan.Meals && plan.Meals.length > 0
                ? `${plan.Meals.length / plan.DurationDays} per day avg.`
                : "No meals specified"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Preparation Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalPrepTime > 60 ? `${Math.floor(totalPrepTime / 60)}h ${totalPrepTime % 60}m` : `${totalPrepTime}m`}
            </div>
            <p className="text-xs text-muted-foreground">Total preparation time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Assigned To</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.AssignedTo?.length || 0}</div>
            <p className="text-xs text-muted-foreground">Active clients</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            {plan.Description ? (
              <p>{plan.Description}</p>
            ) : (
              <p className="text-muted-foreground">No description provided for this meal plan.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nutritional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">Total Calories</p>
                <p className="text-2xl font-bold">{plan.TotalCalories || 0} kcal</p>
              </div>
              <div>
                <p className="text-sm font-medium">Per Meal Average</p>
                <p className="text-lg">{avgCaloriesPerMeal || 0} kcal</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Macronutrient Distribution</p>
              <MacrosChart
                protein={plan.Macros?.Protein || 0}
                carbs={plan.Macros?.Carbs || 0}
                fats={plan.Macros?.Fats || 0}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Meal Type Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <span className="text-2xl font-bold">{mealTypes.breakfast}</span>
              <span className="text-sm text-muted-foreground">Breakfast</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <span className="text-2xl font-bold">{mealTypes.lunch}</span>
              <span className="text-sm text-muted-foreground">Lunch</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <span className="text-2xl font-bold">{mealTypes.dinner}</span>
              <span className="text-sm text-muted-foreground">Dinner</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted rounded-lg">
              <span className="text-2xl font-bold">{mealTypes.snack}</span>
              <span className="text-sm text-muted-foreground">Snacks</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
