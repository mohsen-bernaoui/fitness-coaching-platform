import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Flame, Beef, Wheat, FuelIcon as Oil } from "lucide-react";

interface Ingredient {
  Name: string;
  Amount: number;
  Unit: string;
}

interface Meal {
  MealType: string;
  Name: string;
  Description: string;
  Ingredients: Ingredient[];
  Calories: number;
  Protein: number;
  Carbs: number;
  Fats: number;
  PreparationTime: number;
  Instructions: string[];
  ImageUrl?: string;
}

interface MealPlan {
  _id: string;
  Title: string;
  Description: string;
  DurationDays: number;
  TotalCalories: number;
  Macros: {
    Protein: number;
    Carbs: number;
    Fats: number;
  };
  Meals: Meal[];
}

interface MealPlanDetailsProps {
  plan: MealPlan;
}

export default function MealPlanDetails({ plan }: MealPlanDetailsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">{plan.Title}</h2>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="outline">{plan.DurationDays} days</Badge>
          <Badge variant="outline">{plan.TotalCalories} calories/day</Badge>
        </div>
        <p className="mt-4 text-muted-foreground">{plan.Description}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Beef className="mr-2 h-4 w-4 text-rose-500" />
                <span>Protein</span>
              </div>
              <span className="font-medium">{plan.Macros.Protein}g</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Wheat className="mr-2 h-4 w-4 text-amber-700" />
                <span>Carbs</span>
              </div>
              <span className="font-medium">{plan.Macros.Carbs}g</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Oil className="mr-2 h-4 w-4 text-yellow-700" />
                <span>Fats</span>
              </div>
              <span className="font-medium">{plan.Macros.Fats}g</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Meals</h3>
        <div className="space-y-4">
          {plan.Meals.map((meal, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{meal.Name}</CardTitle>
                    <CardDescription className="capitalize">
                      {meal.MealType}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="flex items-center">
                    <Flame className="mr-1 h-3 w-3 text-orange-700" />
                    {meal.Calories} cal
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{meal.Description}</p>

                <div className="grid grid-cols-3 gap-2 text-sm mb-4">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground">Protein</span>
                    <span className="font-medium">{meal.Protein}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-muted-foreground">Carbs</span>
                    <span className="font-medium">{meal.Carbs}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-muted-foreground">Fats</span>
                    <span className="font-medium">{meal.Fats}g</span>
                  </div>
                </div>

                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>{meal.PreparationTime} min preparation time</span>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">Ingredients</h4>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    {meal.Ingredients.map((ingredient, idx) => (
                      <li key={idx}>
                        {ingredient.Amount} {ingredient.Unit} {ingredient.Name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Instructions</h4>
                  <ol className="list-decimal list-inside text-sm space-y-1">
                    {meal.Instructions.map((instruction, idx) => (
                      <li key={idx}>{instruction}</li>
                    ))}
                  </ol>
                </div>

                {meal.ImageUrl && (
                  <div className="mt-4">
                    <img
                      src={meal.ImageUrl || "/placeholder.svg"}
                      alt={meal.Name}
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
