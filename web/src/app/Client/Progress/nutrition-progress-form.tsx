

import { useState, useEffect } from "react";
import { useClientProgress } from "@/Hooks/Service/Client/Use-ClientProgress";
import {
  useGetMealPlans,
  useGetMealPlanDetails,
} from "@/Hooks/Service/Client/Use-ClientPlan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function NutritionProgressForm() {
  const { logNutritionProgress } = useClientProgress();
  const { data: mealPlans } = useGetMealPlans();
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [selectedMealId, setSelectedMealId] = useState("");
  const { data: planDetails } = useGetMealPlanDetails(selectedPlanId);

  const [formData, setFormData] = useState({
    MealPlanId: "",
    MealId: "",
    Portion: "1",
    WaterIntake: "",
    CaloriesConsumed: "",
  });

  useEffect(() => {
    if (selectedPlanId) {
      setFormData((prev) => ({
        ...prev,
        MealPlanId: selectedPlanId,
        MealId: "",
      }));
      setSelectedMealId("");
    }
  }, [selectedPlanId]);

  useEffect(() => {
    if (selectedMealId) {
      setFormData((prev) => ({
        ...prev,
        MealId: selectedMealId,
      }));
    }
  }, [selectedMealId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [tried, setTried] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPlanId || !selectedMealId) return setTried(true);
    setTried(false);

    // Convert string values to numbers
    const formattedData = {
      ...formData,
      Portion: Number.parseFloat(formData.Portion) || 1,
      WaterIntake: Number.parseFloat(formData.WaterIntake) || 0,
      CaloriesConsumed: Number.parseInt(formData.CaloriesConsumed) || 0,
    };

    logNutritionProgress.mutate(formattedData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Nutrition Progress</CardTitle>
        <CardDescription>Track your meals and water intake</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mealPlan">Meal Plan</Label>
            <Select value={selectedPlanId} onValueChange={setSelectedPlanId}>
              <SelectTrigger id="mealPlan">
                <SelectValue placeholder="Select a meal plan" />
              </SelectTrigger>
              <SelectContent>
                {mealPlans?.MealPlans?.map((plan) => (
                  <SelectItem key={plan._id} value={plan._id}>
                    {plan.Title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="meal">Meal</Label>
            <Select
              value={selectedMealId}
              onValueChange={setSelectedMealId}
              disabled={!selectedPlanId || !planDetails}
            >
              <SelectTrigger id="meal">
                <SelectValue placeholder="Select a meal" />
              </SelectTrigger>
              <SelectContent>
                {planDetails?.MealPlan?.Meals?.map((meal, index) => (
                  <SelectItem key={meal._id} value={meal._id}>
                    {meal.Name} ({meal.MealType})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="portion">Portion Size</Label>
              <Input
                id="portion"
                name="Portion"
                type="number"
                step="0.25"
                placeholder="Portion"
                value={formData.Portion}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="water">Water Intake (ml)</Label>
              <Input
                id="water"
                name="WaterIntake"
                type="number"
                placeholder="Water"
                value={formData.WaterIntake}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories">Calories Consumed</Label>
              <Input
                id="calories"
                name="CaloriesConsumed"
                type="number"
                placeholder="Calories"
                value={formData.CaloriesConsumed}
                onChange={handleChange}
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-2">
          {tried && (!selectedPlanId || !selectedMealId) && (
            <p role="alert" className="text-sm text-destructive">
              Choose a meal plan and a meal first.
            </p>
          )}
          <Button
            type="submit"
            className="w-full"
            disabled={logNutritionProgress.isLoading}
          >
            {logNutritionProgress.isLoading ? "Saving..." : "Log Nutrition"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
