

import type React from "react"
import { useGetMealPlanById } from "@/Hooks/Service/Admin/useAdminMealPlans"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MealPlanOverviewTab } from "./meal-plan-overview-tab"
import { MealPlanMealsTab } from "./meal-plan-meals-tab"
import { MealPlanClientsTab } from "./meal-plan-clients-tab"
import { Utensils } from "lucide-react"

interface MealPlanDetailsProps {
  planId: string
}

export const MealPlanDetails: React.FC<MealPlanDetailsProps> = ({ planId }) => {
  const { data, isLoading } = useGetMealPlanById(planId)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!data || !data.MealPlan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Meal Plan Not Found</CardTitle>
          <CardDescription>The requested meal plan information could not be found.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const { MealPlan: plan } = data

  const getTrainerName = (createdBy: any) => {
    if (!createdBy) return "Unknown"
    if (typeof createdBy === "string") return createdBy
    if (createdBy.User && typeof createdBy.User !== "string") {
      return `${createdBy.User.FirstName || ""} ${createdBy.User.LastName || ""}`
    }
    return "Unknown"
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Utensils className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{plan.Title}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="outline">
                {plan.TotalCalories ? `${plan.TotalCalories} kcal` : "No calories specified"}
              </Badge>
              <Badge variant="outline">{plan.DurationDays ? `${plan.DurationDays} days` : "No duration set"}</Badge>
              <Badge variant={plan.IsActive ? "default" : "secondary"}>{plan.IsActive ? "Active" : "Inactive"}</Badge>
              <Badge variant={plan.IsPublic ? "default" : "outline"}>{plan.IsPublic ? "Public" : "Private"}</Badge>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Created by {getTrainerName(plan.CreatedBy)} • {new Date(plan.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="meals">Meals ({plan.Meals?.length || 0})</TabsTrigger>
          <TabsTrigger value="clients">Assigned Clients ({plan.AssignedTo?.length || 0})</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <MealPlanOverviewTab plan={plan} />
        </TabsContent>
        <TabsContent value="meals">
          <MealPlanMealsTab meals={plan.Meals || []} />
        </TabsContent>
        <TabsContent value="clients">
          <MealPlanClientsTab clients={plan.AssignedTo || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
