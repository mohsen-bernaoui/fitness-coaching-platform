import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Dumbbell } from "lucide-react"

interface WorkoutPlanOverviewTabProps {
  plan: any
}

export const WorkoutPlanOverviewTab: React.FC<WorkoutPlanOverviewTabProps> = ({ plan }) => {
  // Calculate total exercises, sets, and estimated time
  const totalExercises = plan.Exercises?.length || 0
  const totalSets = plan.Exercises?.reduce((acc: number, exercise: any) => acc + (exercise.Sets || 0), 0) || 0

  // Estimate total workout time (in minutes) based on exercises, sets, reps and rest periods
  const estimateWorkoutTime = () => {
    if (!plan.Exercises || plan.Exercises.length === 0) return 0

    return plan.Exercises.reduce((total: number, exercise: any) => {
      const sets = exercise.Sets || 0
      const reps = exercise.Reps || 0
      const restPeriod = exercise.RestPeriod || 0
      const duration = exercise.Duration || 0

      // If duration is specified, use it directly
      if (duration > 0) {
        return total + duration + (sets - 1) * restPeriod
      }

      // Otherwise estimate based on reps (assume 3 seconds per rep)
      const timePerSet = reps * 3
      return total + sets * timePerSet + (sets - 1) * restPeriod
    }, 0)
  }

  const estimatedTimeMinutes = estimateWorkoutTime()

  // Get unique muscle groups
  const muscleGroups = new Set<string>()
  plan.Exercises?.forEach((exercise: any) => {
    if (exercise.MuscleGroups && Array.isArray(exercise.MuscleGroups)) {
      exercise.MuscleGroups.forEach((group: string) => muscleGroups.add(group))
    }
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Duration</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.DurationWeeks || 0} weeks</div>
            <p className="text-xs text-muted-foreground">
              {plan.DurationWeeks ? `${plan.DurationWeeks * 7} days total` : "No duration specified"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Exercises</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalExercises}</div>
            <p className="text-xs text-muted-foreground">{totalSets} total sets</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Estimated Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {estimatedTimeMinutes > 60
                ? `${Math.floor(estimatedTimeMinutes / 60)}h ${estimatedTimeMinutes % 60}m`
                : `${estimatedTimeMinutes}m`}
            </div>
            <p className="text-xs text-muted-foreground">Per workout session</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Assigned To</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{plan.AssignedTo?.length || 0}</div>
            <p className="text-xs text-muted-foreground">Active clients</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            {plan.Description ? (
              <p>{plan.Description}</p>
            ) : (
              <p className="text-muted-foreground">No description provided for this workout plan.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Muscle Groups</CardTitle>
          </CardHeader>
          <CardContent>
            {muscleGroups.size > 0 ? (
              <div className="flex flex-wrap gap-2">
                {Array.from(muscleGroups).map((group, index) => (
                  <Badge key={index} variant="secondary">
                    {group}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No muscle groups specified for this workout plan.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
