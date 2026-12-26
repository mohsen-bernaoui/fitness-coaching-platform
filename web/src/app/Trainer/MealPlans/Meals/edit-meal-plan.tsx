import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useUpdateMealPlan,
  useGetMealPlans,
} from "@/Hooks/Service/Trainer/Use-MealPlan";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Trash2, ArrowLeft, Save } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export default function EditMealPlan() {
  const { mealPlanId } = useParams();
  const navigate = useNavigate();
  const { mutate: updateMealPlan, isLoading: isUpdating } = useUpdateMealPlan();
  const { data: mealPlansResponse, isLoading: isLoadingPlans } =
    useGetMealPlans();

  const [mealPlanData, setMealPlanData] = useState({
    Title: "",
    Description: "",
    DurationDays: 7,
    TotalCalories: 0,
    Macros: {
      Protein: 0,
      Carbs: 0,
      Fats: 0,
    },
    Meals: [],
    IsPublic: false,
    AssignedTo: [],
    IsActive: true,
  });

  const [currentMeal, setCurrentMeal] = useState({
    MealType: "breakfast",
    Name: "",
    Description: "",
    Calories: 0,
    Protein: 0,
    Carbs: 0,
    Fats: 0,
    PreparationTime: 0,
    Instructions: [""],
    Ingredients: [{ Name: "", Amount: 0, Unit: "g" }],
    ImageUrl: "",
  });

  // Load meal plan data when component mounts
  useEffect(() => {
    if (mealPlansResponse && mealPlanId) {
      const plan = mealPlansResponse.MealPlan.find(
        (plan) => plan._id === mealPlanId
      );
      if (plan) {
        setMealPlanData({
          Title: plan.Title ?? "",
          Description: plan.Description ?? "",
          DurationDays: plan.DurationDays ?? 7,
          TotalCalories: plan.TotalCalories ?? 0,
          Macros: {
            Protein: plan.Macros?.Protein ?? 0,
            Carbs: plan.Macros?.Carbs ?? 0,
            Fats: plan.Macros?.Fats ?? 0,
          },
          Meals: plan.Meals ?? [],
          IsPublic: plan.IsPublic ?? false,
          AssignedTo: plan.AssignedTo ?? [],
          IsActive: plan.IsActive !== undefined ? plan.IsActive : true,
        });
      }
    }
  }, [mealPlansResponse, mealPlanId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMealPlanData({ ...mealPlanData, [name]: value });
  };

  const handleMacroChange = (e) => {
    const { name, value } = e.target;
    setMealPlanData({
      ...mealPlanData,
      Macros: { ...mealPlanData.Macros, [name]: Number(value) },
    });
  };

  const handleMealInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentMeal({ ...currentMeal, [name]: value });
  };

  const handleMealNumberChange = (e) => {
    const { name, value } = e.target;
    setCurrentMeal({ ...currentMeal, [name]: Number(value) });
  };

  const handleInstructionChange = (index, value) => {
    const updatedInstructions = [...currentMeal.Instructions];
    updatedInstructions[index] = value;
    setCurrentMeal({ ...currentMeal, Instructions: updatedInstructions });
  };

  const addInstruction = () => {
    setCurrentMeal({
      ...currentMeal,
      Instructions: [...currentMeal.Instructions, ""],
    });
  };

  const removeInstruction = (index) => {
    const updatedInstructions = [...currentMeal.Instructions];
    updatedInstructions.splice(index, 1);
    setCurrentMeal({ ...currentMeal, Instructions: updatedInstructions });
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...currentMeal.Ingredients];
    updatedIngredients[index] = {
      ...updatedIngredients[index],
      [field]: field === "Amount" ? Number(value) : value,
    };
    setCurrentMeal({ ...currentMeal, Ingredients: updatedIngredients });
  };

  const addIngredient = () => {
    setCurrentMeal({
      ...currentMeal,
      Ingredients: [
        ...currentMeal.Ingredients,
        { Name: "", Amount: 0, Unit: "g" },
      ],
    });
  };

  const removeIngredient = (index) => {
    const updatedIngredients = [...currentMeal.Ingredients];
    updatedIngredients.splice(index, 1);
    setCurrentMeal({ ...currentMeal, Ingredients: updatedIngredients });
  };

  const addMeal = () => {
    setMealPlanData({
      ...mealPlanData,
      Meals: [...mealPlanData.Meals, currentMeal],
    });

    // Reset current meal form
    setCurrentMeal({
      MealType: "breakfast",
      Name: "",
      Description: "",
      Calories: 0,
      Protein: 0,
      Carbs: 0,
      Fats: 0,
      PreparationTime: 0,
      Instructions: [""],
      Ingredients: [{ Name: "", Amount: 0, Unit: "g" }],
      ImageUrl: "",
    });
  };

  const removeMeal = (index) => {
    const updatedMeals = [...mealPlanData.Meals];
    updatedMeals.splice(index, 1);
    setMealPlanData({ ...mealPlanData, Meals: updatedMeals });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMealPlan(
      { mealPlanId, updateData: mealPlanData },
      {
        onSuccess: () => {
          navigate("/Trainer/Meal-Plans");
        },
      }
    );
  };

  if (isLoadingPlans) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-[200px] w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Back to meal plans"
          onClick={() => navigate("/Trainer/Meal-Plans")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Edit Meal Plan</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Plan Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="Title">Plan Title</Label>
                <Input
                  id="Title"
                  name="Title"
                  value={mealPlanData.Title}
                  onChange={handleInputChange}
                  placeholder="Enter plan title"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="DurationDays">Duration (Days)</Label>
                <Input
                  id="DurationDays"
                  name="DurationDays"
                  type="number"
                  value={mealPlanData.DurationDays}
                  onChange={(e) =>
                    setMealPlanData({
                      ...mealPlanData,
                      DurationDays: Number(e.target.value),
                    })
                  }
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="Description">Description</Label>
              <Textarea
                id="Description"
                name="Description"
                value={mealPlanData.Description}
                onChange={handleInputChange}
                placeholder="Enter plan description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Nutritional Targets</Label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="TotalCalories">Total Calories</Label>
                  <Input
                    id="TotalCalories"
                    name="TotalCalories"
                    type="number"
                    value={mealPlanData.TotalCalories}
                    onChange={(e) =>
                      setMealPlanData({
                        ...mealPlanData,
                        TotalCalories: Number(e.target.value),
                      })
                    }
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="Protein">Protein (g)</Label>
                  <Input
                    id="Protein"
                    name="Protein"
                    type="number"
                    value={mealPlanData.Macros.Protein}
                    onChange={handleMacroChange}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="Carbs">Carbs (g)</Label>
                  <Input
                    id="Carbs"
                    name="Carbs"
                    type="number"
                    value={mealPlanData.Macros.Carbs}
                    onChange={handleMacroChange}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="Fats">Fats (g)</Label>
                  <Input
                    id="Fats"
                    name="Fats"
                    type="number"
                    value={mealPlanData.Macros.Fats}
                    onChange={handleMacroChange}
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="IsPublic"
                checked={mealPlanData.IsPublic}
                onCheckedChange={(checked) =>
                  setMealPlanData({ ...mealPlanData, IsPublic: checked })
                }
              />
              <Label htmlFor="IsPublic">Make this plan public</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="IsActive"
                checked={mealPlanData.IsActive}
                onCheckedChange={(checked) =>
                  setMealPlanData({ ...mealPlanData, IsActive: checked })
                }
              />
              <Label htmlFor="IsActive">Plan is active</Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Meals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {mealPlanData.Meals.length > 0 ? (
              <div className="space-y-4">
                {mealPlanData.Meals.map((meal, index) => (
                  <div key={index} className="rounded-lg border p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{meal.Name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {meal.MealType.charAt(0).toUpperCase() +
                            meal.MealType.slice(1)}{" "}
                          • {meal.Calories} calories
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeMeal(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                No meals added yet. Add your first meal below.
              </div>
            )}

            <Card className="border-dashed">
              <CardHeader>
                <CardTitle>Add New Meal</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                    <TabsTrigger value="instructions">Instructions</TabsTrigger>
                  </TabsList>

                  <TabsContent value="details" className="space-y-4 pt-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="MealName">Meal Name</Label>
                        <Input
                          id="MealName"
                          name="Name"
                          value={currentMeal.Name}
                          onChange={handleMealInputChange}
                          placeholder="Enter meal name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="MealType">Meal Type</Label>
                        <Select
                          value={currentMeal.MealType}
                          onValueChange={(value) =>
                            setCurrentMeal({ ...currentMeal, MealType: value })
                          }
                        >
                          <SelectTrigger id="MealType">
                            <SelectValue placeholder="Select meal type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="breakfast">Breakfast</SelectItem>
                            <SelectItem value="lunch">Lunch</SelectItem>
                            <SelectItem value="dinner">Dinner</SelectItem>
                            <SelectItem value="snack">Snack</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="MealDescription">Description</Label>
                      <Textarea
                        id="MealDescription"
                        name="Description"
                        value={currentMeal.Description}
                        onChange={handleMealInputChange}
                        placeholder="Enter meal description"
                        rows={2}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                      <div className="space-y-2">
                        <Label htmlFor="MealCalories">Calories</Label>
                        <Input
                          id="MealCalories"
                          name="Calories"
                          type="number"
                          value={currentMeal.Calories}
                          onChange={handleMealNumberChange}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="MealProtein">Protein (g)</Label>
                        <Input
                          id="MealProtein"
                          name="Protein"
                          type="number"
                          value={currentMeal.Protein}
                          onChange={handleMealNumberChange}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="MealCarbs">Carbs (g)</Label>
                        <Input
                          id="MealCarbs"
                          name="Carbs"
                          type="number"
                          value={currentMeal.Carbs}
                          onChange={handleMealNumberChange}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="MealFats">Fats (g)</Label>
                        <Input
                          id="MealFats"
                          name="Fats"
                          type="number"
                          value={currentMeal.Fats}
                          onChange={handleMealNumberChange}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="PreparationTime">Prep Time (min)</Label>
                        <Input
                          id="PreparationTime"
                          name="PreparationTime"
                          type="number"
                          value={currentMeal.PreparationTime}
                          onChange={handleMealNumberChange}
                          min="0"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ImageUrl">Image URL</Label>
                      <Input
                        id="ImageUrl"
                        name="ImageUrl"
                        value={currentMeal.ImageUrl}
                        onChange={handleMealInputChange}
                        placeholder="Enter image URL"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="ingredients" className="space-y-4 pt-4">
                    {currentMeal.Ingredients.map((ingredient, index) => (
                      <div key={index} className="flex items-end gap-2">
                        <div className="flex-1 space-y-2">
                          <Label htmlFor={`ingredient-name-${index}`}>Ingredient Name</Label>
                          <Input id={`ingredient-name-${index}`}
                            value={ingredient.Name}
                            onChange={(e) =>
                              handleIngredientChange(
                                index,
                                "Name",
                                e.target.value
                              )
                            }
                            placeholder="e.g., Chicken Breast"
                          />
                        </div>
                        <div className="w-20 space-y-2">
                          <Label htmlFor={`amount-${index}`}>Amount</Label>
                          <Input id={`amount-${index}`}
                            type="number"
                            value={ingredient.Amount}
                            onChange={(e) =>
                              handleIngredientChange(
                                index,
                                "Amount",
                                e.target.value
                              )
                            }
                            min="0"
                          />
                        </div>
                        <div className="w-20 space-y-2">
                          <Label htmlFor="unit">Unit</Label>
                          <Select
                            value={ingredient.Unit}
                            onValueChange={(value) =>
                              handleIngredientChange(index, "Unit", value)
                            }
                          >
                            <SelectTrigger id="unit">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="g">g</SelectItem>
                              <SelectItem value="kg">kg</SelectItem>
                              <SelectItem value="ml">ml</SelectItem>
                              <SelectItem value="l">l</SelectItem>
                              <SelectItem value="tbsp">tbsp</SelectItem>
                              <SelectItem value="tsp">tsp</SelectItem>
                              <SelectItem value="cup">cup</SelectItem>
                              <SelectItem value="oz">oz</SelectItem>
                              <SelectItem value="piece">piece</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          type="button"
                          onClick={() => removeIngredient(index)}
                          disabled={currentMeal.Ingredients.length <= 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addIngredient}
                      className="mt-2"
                    >
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Ingredient
                    </Button>
                  </TabsContent>

                  <TabsContent value="instructions" className="space-y-4 pt-4">
                    {currentMeal.Instructions.map((instruction, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="flex-none">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <Input
                            value={instruction}
                            onChange={(e) =>
                              handleInstructionChange(index, e.target.value)
                            }
                            placeholder={`Step ${index + 1}`}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          type="button"
                          onClick={() => removeInstruction(index)}
                          disabled={currentMeal.Instructions.length <= 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addInstruction}
                      className="mt-2"
                    >
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Step
                    </Button>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 flex justify-end">
                  <Button
                    type="button"
                    onClick={addMeal}
                    disabled={!currentMeal.Name}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Meal to Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/Trainer/Meal-Plans")}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={
              isUpdating ||
              !mealPlanData.Title ||
              mealPlanData.Meals.length === 0
            }
          >
            <Save className="mr-2 h-4 w-4" />
            {isUpdating ? "Updating..." : "Update Meal Plan"}
          </Button>
        </div>
      </form>
    </div>
  );
}
