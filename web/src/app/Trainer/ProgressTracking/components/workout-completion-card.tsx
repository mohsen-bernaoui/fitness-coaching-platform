import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface WorkoutCompletionCardProps {
  data: {
    completed: number
    total: number
    completionRate: number
  }
}

export function WorkoutCompletionCard({ data }: WorkoutCompletionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Workout Completion</CardTitle>
        <CardDescription>Percentage of workouts completed</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Completion Rate</span>
            <span className="text-xl font-bold">{Math.round(data.completionRate)}%</span>
          </div>
          <Progress value={data.completionRate} className="h-2" />
          <div className="text-sm text-muted-foreground text-center mt-2">
            {data.completed} of {data.total} workouts completed
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
