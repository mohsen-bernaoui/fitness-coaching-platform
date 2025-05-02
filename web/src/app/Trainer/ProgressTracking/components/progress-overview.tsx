import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { ProgressEntry } from "@/hooks/use-progress"

interface ProgressOverviewProps {
  latestProgress?: ProgressEntry
}

export function ProgressOverview({ latestProgress }: ProgressOverviewProps) {
  if (!latestProgress) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Current Progress</CardTitle>
          <CardDescription>No progress data available</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Progress</CardTitle>
        <CardDescription>Last updated: {formatDate(latestProgress.Date)}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Weight</p>
            <p className="text-2xl font-bold">{latestProgress.Weight || "N/A"} kg</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Body Fat</p>
            <p className="text-2xl font-bold">{latestProgress.BodyFatPercentage || "N/A"}%</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Mood</p>
            <p className="text-2xl font-bold capitalize">{latestProgress.Mood || "N/A"}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">Energy Level</p>
            <p className="text-2xl font-bold">{latestProgress.EnergyLevel || "N/A"}/10</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
