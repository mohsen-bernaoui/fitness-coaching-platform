import type React from "react"
import { useGetProgressTrackingById } from "@/Hooks/Service/Admin/useAdminProgressTracking"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProgressTrackingOverviewTab } from "./progress-tracking-overview-tab"
import { ProgressTrackingMeasurementsTab } from "./progress-tracking-measurements-tab"
import { ProgressTrackingWorkoutTab } from "./progress-tracking-workout-tab"
import { ProgressTrackingNutritionTab } from "./progress-tracking-nutrition-tab"
import { ProgressTrackingHistoryTab } from "./progress-tracking-history-tab"

interface ProgressTrackingDetailsProps {
  trackingId: string
}

export const ProgressTrackingDetails: React.FC<ProgressTrackingDetailsProps> = ({ trackingId }) => {
  const { data, isLoading } = useGetProgressTrackingById(trackingId)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!data || !data.ProgressTracking) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Tracking Not Found</CardTitle>
          <CardDescription>The requested progress tracking information could not be found.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const { ProgressTracking } = data
  const clientName = ProgressTracking.Client.name || "Unknown Client"
  const date = new Date(ProgressTracking.Date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const getMoodColor = (mood?: string) => {
    switch (mood) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-300"
      case "good":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "neutral":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "poor":
        return "bg-orange-100 text-orange-800 border-orange-300"
      case "terrible":
        return "bg-red-100 text-red-800 border-red-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const hasWorkoutData = ProgressTracking.WorkoutProgress && ProgressTracking.WorkoutProgress.length > 0
  const hasNutritionData = ProgressTracking.NutritionProgress && ProgressTracking.NutritionProgress.length > 0
  const hasBodyMeasurements =
    ProgressTracking.BodyMeasurements &&
    (ProgressTracking.BodyMeasurements.Chest ||
      ProgressTracking.BodyMeasurements.Waist ||
      ProgressTracking.BodyMeasurements.Hips ||
      ProgressTracking.BodyMeasurements.Arms ||
      ProgressTracking.BodyMeasurements.Thighs)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{clientName}</h1>
            <p className="text-muted-foreground">Progress tracking from {date}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {ProgressTracking.Weight && (
              <Badge variant="outline" className="text-sm">
                Weight: {ProgressTracking.Weight} kg
              </Badge>
            )}
            {ProgressTracking.BodyFatPercentage && (
              <Badge variant="outline" className="text-sm">
                Body Fat: {ProgressTracking.BodyFatPercentage}%
              </Badge>
            )}
            {ProgressTracking.Mood && (
              <Badge variant="outline" className={`capitalize text-sm ${getMoodColor(ProgressTracking.Mood)}`}>
                Mood: {ProgressTracking.Mood}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="measurements" disabled={!hasBodyMeasurements}>
            Measurements
          </TabsTrigger>
          <TabsTrigger value="workout" disabled={!hasWorkoutData}>
            Workout
          </TabsTrigger>
          <TabsTrigger value="nutrition" disabled={!hasNutritionData}>
            Nutrition
          </TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <ProgressTrackingOverviewTab tracking={ProgressTracking} />
        </TabsContent>
        <TabsContent value="measurements">
          <ProgressTrackingMeasurementsTab tracking={ProgressTracking} />
        </TabsContent>
        <TabsContent value="workout">
          <ProgressTrackingWorkoutTab tracking={ProgressTracking} />
        </TabsContent>
        <TabsContent value="nutrition">
          <ProgressTrackingNutritionTab tracking={ProgressTracking} />
        </TabsContent>
        <TabsContent value="history">
          <ProgressTrackingHistoryTab clientId={ProgressTracking.Client._id} currentTrackingId={ProgressTracking._id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
