import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetMealPlans } from "@/Hooks/Service/Trainer/Use-MealPlan";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Clock, Edit } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ViewMealPlan() {
  const { mealPlanId } = useParams();
  const navigate = useNavigate();
  const { data: mealPlansResponse, isLoading } = useGetMealPlans();
  const [mealPlan, setMealPlan] = useState(null);

  useEffect(() => {
    if (mealPlansResponse && mealPlanId) {
      const plan = mealPlansResponse.MealPlan.find(
        (plan) => plan._id === mealPlanId
      );
      if (plan) {
        setMealPlan(plan);
      }
    }
  }, [mealPlansResponse, mealPlanId]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  if (!mealPlan) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-bold">Meal Plan Not Found</h2>
        <p className="text-muted-foreground">
          The meal plan you're looking for doesn't exist or you don't have
          access to it.
        </p>
        <Button
          className="mt-4"
          onClick={() => navigate("/Trainer/Meal-Plans")}
        >
          Back to Meal Plans
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/Trainer/Meal-Plans")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">
            {mealPlan.Title}
          </h1>
        </div>
        <Button
          variant="outline"
          onClick={() => navigate(`/Trainer/Meal-Plans/Edit/${mealPlanId}`)}
        >
          <Edit className="mr-2 h-4 w-4" />
          Edit Plan
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Plan Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Description</h3>
                <p className="text-muted-foreground">
                  {mealPlan.Description || "No description provided."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-700 hover:bg-blue-50"
                >
                  {mealPlan.DurationDays} days
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-700 hover:bg-green-50"
                >
                  {mealPlan.TotalCalories} calories
                </Badge>
                {mealPlan.IsPublic && (
                  <Badge
                    variant="outline"
                    className="bg-purple-50 text-purple-700 hover:bg-purple-50"
                  >
                    Public
                  </Badge>
                )}
                {!mealPlan.IsActive && (
                  <Badge
                    variant="outline"
                    className="bg-red-50 text-red-700 hover:bg-red-50"
                  >
                    Inactive
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Nutritional Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border p-3 text-center">
                  <div className="text-2xl font-bold">
                    {mealPlan.TotalCalories}
                  </div>
                  <div className="text-xs text-muted-foreground">Calories</div>
                </div>
                <div className="rounded-lg border p-3 text-center">
                  <div className="text-2xl font-bold">
                    {mealPlan.Meals?.length || 0}
                  </div>
                  <div className="text-xs text-muted-foreground">Meals</div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Macronutrients</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border p-2 text-center">
                    <div className="text-lg font-medium">
                      {mealPlan.Macros?.Protein || 0}g
                    </div>
                    <div className="text-xs text-muted-foreground">Protein</div>
                  </div>
                  <div className="rounded-lg border p-2 text-center">
                    <div className="text-lg font-medium">
                      {mealPlan.Macros?.Carbs || 0}g
                    </div>
                    <div className="text-xs text-muted-foreground">Carbs</div>
                  </div>
                  <div className="rounded-lg border p-2 text-center">
                    <div className="text-lg font-medium">
                      {mealPlan.Macros?.Fats || 0}g
                    </div>
                    <div className="text-xs text-muted-foreground">Fats</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Meals</CardTitle>
        </CardHeader>
        <CardContent>
          {mealPlan.Meals && mealPlan.Meals.length > 0 ? (
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
                <TabsTrigger value="lunch">Lunch</TabsTrigger>
                <TabsTrigger value="dinner">Dinner</TabsTrigger>
                <TabsTrigger value="snack">Snack</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4 pt-4">
                {mealPlan.Meals.map((meal, index) => (
                  <MealCard key={index} meal={meal} />
                ))}
              </TabsContent>

              {["breakfast", "lunch", "dinner", "snack"].map((mealType) => (
                <TabsContent
                  key={mealType}
                  value={mealType}
                  className="space-y-4 pt-4"
                >
                  {mealPlan.Meals.filter(
                    (meal) => meal.MealType === mealType
                  ).map((meal, index) => (
                    <MealCard key={index} meal={meal} />
                  ))}
                  {mealPlan.Meals.filter((meal) => meal.MealType === mealType)
                    .length === 0 && (
                    <div className="text-center py-6 text-muted-foreground">
                      No {mealType} meals in this plan.
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          ) : (
            <div className="text-center py-6 text-muted-foreground">
              No meals in this plan.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function MealCard({ meal }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {meal.ImageUrl && (
          <div className="w-full md:w-1/4">
            <img
              src={meal.ImageUrl || "/placeholder.svg"}
              alt={meal.Name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.target.src = "/placeholder.svg?height=200&width=200";
              }}
            />
          </div>
        )}
        <div className="flex-1 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-medium">{meal.Name}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline">
                  {meal.MealType.charAt(0).toUpperCase() +
                    meal.MealType.slice(1)}
                </Badge>
                <span>•</span>
                <span>{meal.Calories} calories</span>
                {meal.PreparationTime > 0 && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {meal.PreparationTime} min
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Hide Details" : "Show Details"}
              </Button>
            </div>
          </div>

          {meal.Description && (
            <p className="mt-2 text-muted-foreground">{meal.Description}</p>
          )}

          {expanded && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border p-2 text-center">
                  <div className="text-sm font-medium">{meal.Protein}g</div>
                  <div className="text-xs text-muted-foreground">Protein</div>
                </div>
                <div className="rounded-lg border p-2 text-center">
                  <div className="text-sm font-medium">{meal.Carbs}g</div>
                  <div className="text-xs text-muted-foreground">Carbs</div>
                </div>
                <div className="rounded-lg border p-2 text-center">
                  <div className="text-sm font-medium">{meal.Fats}g</div>
                  <div className="text-xs text-muted-foreground">Fats</div>
                </div>
              </div>

              {meal.Ingredients && meal.Ingredients.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Ingredients</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {meal.Ingredients.map((ingredient, index) => (
                      <li key={index} className="text-sm">
                        {ingredient.Name} ({ingredient.Amount} {ingredient.Unit}
                        )
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {meal.Instructions && meal.Instructions.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Instructions</h4>
                  <ol className="list-decimal pl-5 space-y-1">
                    {meal.Instructions.map((instruction, index) => (
                      <li key={index} className="text-sm">
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
