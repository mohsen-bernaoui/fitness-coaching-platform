"use client"

import type React from "react"
import { useGetWorkoutPlanById } from "@/Hooks/Service/Admin/useAdminWorkoutPlans"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WorkoutPlanOverviewTab } from "./workout-plan-overview-tab"
import { WorkoutPlanExercisesTab } from "./workout-plan-exercises-tab"
import { WorkoutPlanClientsTab } from "./workout-plan-clients-tab"
import { Dumbbell } from "lucide-react"

interface WorkoutPlanDetailsProps {
  planId: string
}

export const WorkoutPlanDetails: React.FC<WorkoutPlanDetailsProps> = ({ planId }) => {
  const { data, isLoading } = useGetWorkoutPlanById(planId)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!data || !data.WorkoutPlan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Workout Plan Not Found</CardTitle>
          <CardDescription>The requested workout plan information could not be found.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const { WorkoutPlan: plan } = data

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
            <Dumbbell className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{plan.Title}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge
                variant="outline"
                className={`capitalize ${
                  plan.Difficulty === "beginner"
                    ? "border-green-500 text-green-600"
                    : plan.Difficulty === "intermediate"
                      ? "border-yellow-500 text-yellow-600"
                      : plan.Difficulty === "advanced"
                        ? "border-red-500 text-red-600"
                        : ""
                }`}
              >
                {plan.Difficulty || "No difficulty set"}
              </Badge>
              <Badge variant="outline">{plan.DurationWeeks ? `${plan.DurationWeeks} weeks` : "No duration set"}</Badge>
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
          <TabsTrigger value="exercises">Exercises ({plan.Exercises?.length || 0})</TabsTrigger>
          <TabsTrigger value="clients">Assigned Clients ({plan.AssignedTo?.length || 0})</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <WorkoutPlanOverviewTab plan={plan} />
        </TabsContent>
        <TabsContent value="exercises">
          <WorkoutPlanExercisesTab exercises={plan.Exercises || []} />
        </TabsContent>
        <TabsContent value="clients">
          <WorkoutPlanClientsTab clients={plan.AssignedTo || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
