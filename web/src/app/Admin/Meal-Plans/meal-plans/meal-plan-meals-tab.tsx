import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Utensils, Clock, Info } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface MealPlanMealsTabProps {
  meals: any[]
}

export const MealPlanMealsTab: React.FC<MealPlanMealsTabProps> = ({ meals }) => {
  if (!meals || meals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Meals</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This meal plan doesn't have any meals defined yet.</p>
        </CardContent>
      </Card>
    )
  }

  // Group meals by type
  const mealsByType = meals.reduce((acc: any, meal: any) => {
    const type = meal.MealType || "other"
    if (!acc[type]) {
      acc[type] = []
    }
    acc[type].push(meal)
    return acc
  }, {})

  const mealTypeOrder = ["breakfast", "lunch", "dinner", "snack", "other"]
  const sortedMealTypes = Object.keys(mealsByType).sort((a, b) => mealTypeOrder.indexOf(a) - mealTypeOrder.indexOf(b))

  return (
    <div className="space-y-6">
      {sortedMealTypes.map((type) => (
        <div key={type} className="space-y-4">
          <h3 className="text-lg font-semibold capitalize">{type}</h3>

          <Accordion type="multiple" className="w-full">
            {mealsByType[type].map((meal: any, index: number) => (
              <AccordionItem
                key={index}
                value={`meal-${type}-${index}`}
                className="border rounded-lg mb-4 overflow-hidden"
              >
                <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-muted/50 [&[data-state=open]>svg]:rotate-180">
                  <div className="flex items-center gap-3 w-full">
                    <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                      <Utensils className="h-5 w-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-medium">{meal.Name}</h3>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {meal.Calories && (
                          <Badge variant="outline" className="text-xs">
                            {meal.Calories} kcal
                          </Badge>
                        )}
                        {meal.PreparationTime && (
                          <Badge variant="outline" className="text-xs flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {meal.PreparationTime} mins
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-0">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      {meal.Description && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-1">Description</h4>
                          <p className="text-sm text-muted-foreground">{meal.Description}</p>
                        </div>
                      )}

                      {meal.Ingredients && meal.Ingredients.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-1">Ingredients</h4>
                          <ul className="list-disc list-inside text-sm text-muted-foreground">
                            {meal.Ingredients.map((ingredient: any, idx: number) => (
                              <li key={idx}>
                                {ingredient.Name}: {ingredient.Amount} {ingredient.Unit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {meal.Instructions && meal.Instructions.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium mb-1">Instructions</h4>
                          <ol className="list-decimal list-inside text-sm text-muted-foreground">
                            {meal.Instructions.map((instruction: string, idx: number) => (
                              <li key={idx}>{instruction}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-4">
                      {meal.ImageUrl && (
                        <div className="rounded-md overflow-hidden border">
                          <img
                            src={meal.ImageUrl || "/placeholder.svg"}
                            alt={meal.Name}
                            className="w-full h-auto max-h-[200px] object-cover"
                          />
                        </div>
                      )}

                      <Card className="bg-muted/50">
                        <CardHeader className="py-2 px-4">
                          <CardTitle className="text-sm flex items-center gap-1">
                            <Info className="h-4 w-4" /> Nutrition Facts
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="py-2 px-4">
                          <dl className="grid grid-cols-2 gap-1 text-sm">
                            <dt>Calories:</dt>
                            <dd className="font-semibold text-right">{meal.Calories || 0} kcal</dd>
                            <dt>Protein:</dt>
                            <dd className="font-semibold text-right">{meal.Protein || 0}g</dd>
                            <dt>Carbs:</dt>
                            <dd className="font-semibold text-right">{meal.Carbs || 0}g</dd>
                            <dt>Fat:</dt>
                            <dd className="font-semibold text-right">{meal.Fats || 0}g</dd>
                          </dl>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  )
}
