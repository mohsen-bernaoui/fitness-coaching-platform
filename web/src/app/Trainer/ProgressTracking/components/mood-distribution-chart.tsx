

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

interface MoodDistributionChartProps {
  data: {
    excellent: number
    good: number
    neutral: number
    poor: number
    terrible: number
  }
}

export function MoodDistributionChart({ data }: MoodDistributionChartProps) {
  const chartData = [
    { name: "Excellent", value: data.excellent, color: "#4ade80" },
    { name: "Good", value: data.good, color: "#a3e635" },
    { name: "Neutral", value: data.neutral, color: "#facc15" },
    { name: "Poor", value: data.poor, color: "#fb923c" },
    { name: "Terrible", value: data.terrible, color: "#f87171" },
  ].filter((item) => item.value > 0)

  const totalEntries = Object.values(data).reduce((sum, value) => sum + value, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mood Distribution</CardTitle>
        <CardDescription>Client's reported mood states</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          {totalEntries > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">No mood data available</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
