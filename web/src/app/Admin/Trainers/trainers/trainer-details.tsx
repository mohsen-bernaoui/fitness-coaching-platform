

import type React from "react"
import { useGetTrainerById } from "@/Hooks/Service/Admin/useAdminTrainers"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrainerProfileTab } from "./trainer-profile-tab"
import { TrainerClientsTab } from "./trainer-clients-tab"
import { TrainerWorkoutPlansTab } from "./trainer-workout-plans-tab"
import { TrainerMealPlansTab } from "./trainer-meal-plans-tab"
import { TrainerProgressTrackingTab } from "./trainer-progress-tracking-tab"

interface TrainerDetailsProps {
  trainerId: string
}

export const TrainerDetails: React.FC<TrainerDetailsProps> = ({ trainerId }) => {
  const { data, isLoading } = useGetTrainerById(trainerId)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!data || !data.Trainer || !data.TrainerInformation) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Trainer Not Found</CardTitle>
          <CardDescription>The requested trainer information could not be found.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const { Trainer, TrainerInformation, Clients, ClientInformation, WorkoutPlans, MealPlans, ProgressTrackings } = data

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-semibold">
            {TrainerInformation.FirstName[0]}
            {TrainerInformation.LastName[0]}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {TrainerInformation.FirstName} {TrainerInformation.LastName}
            </h1>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge variant="outline">{Trainer.Specialty || "General Fitness"}</Badge>
              <Badge variant={Trainer.AvailableForHire ? "default" : "secondary"}>
                {Trainer.AvailableForHire ? "Available for Hire" : "Not Available"}
              </Badge>
              {Trainer.Rating && Trainer.Rating.average > 0 && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <span className="text-yellow-700">★</span> {Trainer.Rating.average.toFixed(1)} ({Trainer.Rating.count}
                  )
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="clients">Clients ({Clients?.length || 0})</TabsTrigger>
          <TabsTrigger value="workout-plans">Workout Plans ({WorkoutPlans?.length || 0})</TabsTrigger>
          <TabsTrigger value="meal-plans">Meal Plans ({MealPlans?.length || 0})</TabsTrigger>
          <TabsTrigger value="progress-tracking">Progress Tracking</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <TrainerProfileTab trainer={Trainer} trainerInfo={TrainerInformation} />
        </TabsContent>
        <TabsContent value="clients">
          <TrainerClientsTab clients={Clients || []} clientInfo={ClientInformation || []} />
        </TabsContent>
        <TabsContent value="workout-plans">
          <TrainerWorkoutPlansTab workoutPlans={WorkoutPlans || []} />
        </TabsContent>
        <TabsContent value="meal-plans">
          <TrainerMealPlansTab mealPlans={MealPlans || []} />
        </TabsContent>
        <TabsContent value="progress-tracking">
          <TrainerProgressTrackingTab progressTrackings={ProgressTrackings || []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
