

import type React from "react"
import { useState } from "react"
import { useUpdateMealPlan } from "@/Hooks/Service/Admin/useAdminMealPlans"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Trash2 } from "lucide-react"

interface MealPlanFormProps {
  planId?: string
  initialData?: any
  onSuccess: () => void
  onCancel: () => void
}

export const MealPlanForm: React.FC<MealPlanFormProps> = ({ planId, initialData, onSuccess, onCancel }) => {
  const updateMealPlan = useUpdateMealPlan()

  const [formData, setFormData] = useState({
    Title: initialData?.Title || "",
    Description: initialData?.Description || "",
    DurationDays: initialData?.DurationDays || "",
    TotalCalories: initialData?.TotalCalories || "",
    Macros: {
      Protein: initialData?.Macros?.Protein || "",
      Carbs: initialData?.Macros?.Carbs || "",
      Fats: initialData?.Macros?.Fats || "",
    },
    Meals: initialData?.Meals || [],
    IsPublic: initialData?.IsPublic !== false,
    IsActive: initialData?.IsActive !== false,
  })

  const [newMeal, setNewMeal] = useState({
    MealType: "breakfast" as "breakfast" | "lunch" | "dinner" | "snack",
    Name: "",
    Description: "",
    Calories: "",
    Protein: "",
    Carbs: "",
    Fats: "",
    PreparationTime: "",
    ImageUrl: "",
    Instructions: [] as string[],
    Ingredients: [] as { Name: string; Amount: number; Unit: string }[],
  })

  const [newIngredient, setNewIngredient] = useState({
    Name: "",
    Amount: "",
    Unit: "g",
  })

  const [newInstruction, setNewInstruction] = useState("")

  const handleInputChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value,
    })
  }

  const handleMacrosChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      Macros: {
        ...formData.Macros,
        [field]: value,
      },
    })
  }

  const handleMealInputChange = (field: string, value: any) => {
    setNewMeal({
      ...newMeal,
      [field]: value,
    })
  }

  const handleIngredientChange = (field: string, value: any) => {
    setNewIngredient({
      ...newIngredient,
      [field]: value,
    })
  }

  const handleAddIngredient = () => {
    if (newIngredient.Name.trim() && newIngredient.Amount) {
      setNewMeal({
        ...newMeal,
        Ingredients: [
          ...newMeal.Ingredients,
          {
            Name: newIngredient.Name.trim(),
            Amount: Number(newIngredient.Amount),
            Unit: newIngredient.Unit,
          },
        ],
      })
      setNewIngredient({
        Name: "",
        Amount: "",
        Unit: "g",
      })
    }
  }

  const handleRemoveIngredient = (index: number) => {
    setNewMeal({
      ...newMeal,
      Ingredients: newMeal.Ingredients.filter((_, i) => i !== index),
    })
  }

  const handleAddInstruction = () => {
    if (newInstruction.trim()) {
      setNewMeal({
        ...newMeal,
        Instructions: [...newMeal.Instructions, newInstruction.trim()],
      })
      setNewInstruction("")
    }
  }

  const handleRemoveInstruction = (index: number) => {
    setNewMeal({
      ...newMeal,
      Instructions: newMeal.Instructions.filter((_, i) => i !== index),
    })
  }

  const handleAddMeal = () => {
    if (newMeal.Name.trim()) {
      setFormData({
        ...formData,
        Meals: [
          ...formData.Meals,
          {
            ...newMeal,
            Calories: newMeal.Calories ? Number(newMeal.Calories) : undefined,
            Protein: newMeal.Protein ? Number(newMeal.Protein) : undefined,
            Carbs: newMeal.Carbs ? Number(newMeal.Carbs) : undefined,
            Fats: newMeal.Fats ? Number(newMeal.Fats) : undefined,
            PreparationTime: newMeal.PreparationTime ? Number(newMeal.PreparationTime) : undefined,
          },
        ],
      })
      setNewMeal({
        MealType: "breakfast",
        Name: "",
        Description: "",
        Calories: "",
        Protein: "",
        Carbs: "",
        Fats: "",
        PreparationTime: "",
        ImageUrl: "",
        Instructions: [],
        Ingredients: [],
      })
    }
  }

  const handleRemoveMeal = (index: number) => {
    setFormData({
      ...formData,
      Meals: formData.Meals.filter((_: any, i: number) => i !== index),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dataToSubmit = {
      ...formData,
      DurationDays: formData.DurationDays ? Number(formData.DurationDays) : undefined,
      TotalCalories: formData.TotalCalories ? Number(formData.TotalCalories) : undefined,
      Macros: {
        Protein: formData.Macros.Protein ? Number(formData.Macros.Protein) : undefined,
        Carbs: formData.Macros.Carbs ? Number(formData.Macros.Carbs) : undefined,
        Fats: formData.Macros.Fats ? Number(formData.Macros.Fats) : undefined,
      },
    }

    if (planId) {
      updateMealPlan.mutate(
        { planId, data: dataToSubmit },
        {
          onSuccess: () => {
            onSuccess()
          },
        },
      )
    } else {
      // In a real app, you would have a createMealPlan mutation
      console.log("Create meal plan with data:", dataToSubmit)
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="meals">Meals ({formData.Meals.length})</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.Title}
                  onChange={(e) => handleInputChange("Title", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the meal plan"
                  className="min-h-[120px]"
                  value={formData.Description}
                  onChange={(e) => handleInputChange("Description", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="durationDays">Duration (days)</Label>
                  <Input
                    id="durationDays"
                    type="number"
                    min="1"
                    value={formData.DurationDays}
                    onChange={(e) => handleInputChange("DurationDays", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="totalCalories">Total Daily Calories</Label>
                  <Input
                    id="totalCalories"
                    type="number"
                    min="0"
                    value={formData.TotalCalories}
                    onChange={(e) => handleInputChange("TotalCalories", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Macronutrients (daily targets)</Label>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="protein" className="text-xs">
                      Protein (g)
                    </Label>
                    <Input
                      id="protein"
                      type="number"
                      min="0"
                      value={formData.Macros.Protein}
                      onChange={(e) => handleMacrosChange("Protein", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="carbs" className="text-xs">
                      Carbs (g)
                    </Label>
                    <Input
                      id="carbs"
                      type="number"
                      min="0"
                      value={formData.Macros.Carbs}
                      onChange={(e) => handleMacrosChange("Carbs", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="fats" className="text-xs">
                      Fats (g)
                    </Label>
                    <Input
                      id="fats"
                      type="number"
                      min="0"
                      value={formData.Macros.Fats}
                      onChange={(e) => handleMacrosChange("Fats", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meals">
          <Card>
            <CardHeader>
              <CardTitle>Meals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Current Meals</h3>
                {formData.Meals.length === 0 ? (
                  <p className="text-muted-foreground">No meals added yet. Add some meals below.</p>
                ) : (
                  <div className="space-y-4">
                    {formData.Meals.map((meal: any, index: number) => (
                      <div key={index} className="flex items-start gap-4 rounded-md border p-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">{meal.Name}</h4>
                              <Badge className="capitalize mt-1">{meal.MealType}</Badge>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveMeal(index)}
                              className="h-8 w-8 p-0 text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </div>
                          <div className="mt-2 text-sm text-muted-foreground line-clamp-1">
                            {meal.Description || "No description"}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <Badge variant="outline">{meal.Calories || 0} kcal</Badge>
                            <Badge variant="outline">P: {meal.Protein || 0}g</Badge>
                            <Badge variant="outline">C: {meal.Carbs || 0}g</Badge>
                            <Badge variant="outline">F: {meal.Fats || 0}g</Badge>
                            {meal.PreparationTime && <Badge variant="outline">{meal.PreparationTime} mins prep</Badge>}
                          </div>
                          <div className="mt-2">
                            <span className="text-sm">
                              {meal.Ingredients?.length || 0} ingredients • {meal.Instructions?.length || 0}{" "}
                              instructions
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-medium">Add New Meal</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mealName">Meal Name</Label>
                    <Input
                      id="mealName"
                      value={newMeal.Name}
                      onChange={(e) => handleMealInputChange("Name", e.target.value)}
                      placeholder="e.g., Grilled Chicken Salad"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mealType">Meal Type</Label>
                    <Select
                      value={newMeal.MealType}
                      onValueChange={(value: any) => handleMealInputChange("MealType", value)}
                    >
                      <SelectTrigger id="mealType">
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
                  <Label htmlFor="mealDescription">Description</Label>
                  <Textarea
                    id="mealDescription"
                    value={newMeal.Description}
                    onChange={(e) => handleMealInputChange("Description", e.target.value)}
                    placeholder="Brief description of the meal"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mealCalories">Calories</Label>
                    <Input
                      id="mealCalories"
                      type="number"
                      min="0"
                      value={newMeal.Calories}
                      onChange={(e) => handleMealInputChange("Calories", e.target.value)}
                      placeholder="e.g., 500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mealProtein">Protein (g)</Label>
                    <Input
                      id="mealProtein"
                      type="number"
                      min="0"
                      value={newMeal.Protein}
                      onChange={(e) => handleMealInputChange("Protein", e.target.value)}
                      placeholder="e.g., 30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mealCarbs">Carbs (g)</Label>
                    <Input
                      id="mealCarbs"
                      type="number"
                      min="0"
                      value={newMeal.Carbs}
                      onChange={(e) => handleMealInputChange("Carbs", e.target.value)}
                      placeholder="e.g., 50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mealFats">Fats (g)</Label>
                    <Input
                      id="mealFats"
                      type="number"
                      min="0"
                      value={newMeal.Fats}
                      onChange={(e) => handleMealInputChange("Fats", e.target.value)}
                      placeholder="e.g., 15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mealPrepTime">Preparation Time (minutes)</Label>
                    <Input
                      id="mealPrepTime"
                      type="number"
                      min="0"
                      value={newMeal.PreparationTime}
                      onChange={(e) => handleMealInputChange("PreparationTime", e.target.value)}
                      placeholder="e.g., 20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mealImageUrl">Image URL</Label>
                    <Input
                      id="mealImageUrl"
                      value={newMeal.ImageUrl}
                      onChange={(e) => handleMealInputChange("ImageUrl", e.target.value)}
                      placeholder="e.g., https://example.com/image.jpg"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Ingredients</Label>
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Ingredient name"
                        value={newIngredient.Name}
                        onChange={(e) => handleIngredientChange("Name", e.target.value)}
                      />
                      <Input
                        type="number"
                        min="0"
                        placeholder="Amount"
                        className="w-24"
                        value={newIngredient.Amount}
                        onChange={(e) => handleIngredientChange("Amount", e.target.value)}
                      />
                      <Select
                        value={newIngredient.Unit}
                        onValueChange={(value) => handleIngredientChange("Unit", value)}
                      >
                        <SelectTrigger className="w-24">
                          <SelectValue placeholder="Unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="g">g</SelectItem>
                          <SelectItem value="oz">oz</SelectItem>
                          <SelectItem value="ml">ml</SelectItem>
                          <SelectItem value="cup">cup</SelectItem>
                          <SelectItem value="tbsp">tbsp</SelectItem>
                          <SelectItem value="tsp">tsp</SelectItem>
                          <SelectItem value="piece">piece</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button type="button" onClick={handleAddIngredient}>
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {newMeal.Ingredients.map((ingredient, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {ingredient.Name} ({ingredient.Amount} {ingredient.Unit})
                          <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemoveIngredient(index)} />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Instructions</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Add an instruction step"
                      value={newInstruction}
                      onChange={(e) => setNewInstruction(e.target.value)}
                    />
                    <Button type="button" onClick={handleAddInstruction}>
                      Add
                    </Button>
                  </div>
                  <ol className="list-decimal list-inside pl-2 pt-2 space-y-1">
                    {newMeal.Instructions.map((instruction, index) => (
                      <li key={index} className="flex items-center justify-between gap-2 text-sm">
                        <span className="flex-1">{instruction}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveInstruction(index)}
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </li>
                    ))}
                  </ol>
                </div>

                <Button type="button" onClick={handleAddMeal} className="w-full" disabled={!newMeal.Name.trim()}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Meal
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Plan Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.IsActive}
                  onCheckedChange={(checked) => handleInputChange("IsActive", checked)}
                />
                <Label htmlFor="isActive">Active</Label>
                <p className="text-sm text-muted-foreground ml-2">When active, this plan can be assigned to clients.</p>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isPublic"
                  checked={formData.IsPublic}
                  onCheckedChange={(checked) => handleInputChange("IsPublic", checked)}
                />
                <Label htmlFor="isPublic">Public</Label>
                <p className="text-sm text-muted-foreground ml-2">
                  When public, this plan is visible to all trainers in the system.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={updateMealPlan.isLoading}>
          {planId ? "Update Meal Plan" : "Create Meal Plan"}
        </Button>
      </div>
    </form>
  )
}
