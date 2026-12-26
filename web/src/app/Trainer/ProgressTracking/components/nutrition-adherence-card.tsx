import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface NutritionAdherenceCardProps {
  data: {
    adhered: number
    total: number
    adherenceRate: number
  }
}

export function NutritionAdherenceCard({ data }: NutritionAdherenceCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nutrition Adherence</CardTitle>
        <CardDescription>Percentage of nutrition plan followed</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Adherence Rate</span>
            <span className="text-xl font-bold">{Math.round(data.adherenceRate)}%</span>
          </div>
          <Progress value={data.adherenceRate} className="h-2" />
          <div className="text-sm text-muted-foreground text-center mt-2">
            {data.adhered} of {data.total} days adhered to plan
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
