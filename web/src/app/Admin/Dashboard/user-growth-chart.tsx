import type React from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Skeleton } from "@/components/ui/skeleton"

interface UserGrowthData {
  _id: {
    year: number
    month: number
  }
  count: number
}

interface UserGrowthChartProps {
  data: UserGrowthData[]
  isLoading: boolean
}

export const UserGrowthChart: React.FC<UserGrowthChartProps> = ({ data, isLoading }) => {
  const formatData = (data: UserGrowthData[]) => {
    return data.map((item) => ({
      date: `${item._id.year}-${item._id.month.toString().padStart(2, "0")}`,
      users: item.count,
    }))
  }

  if (isLoading) {
    return <Skeleton className="h-[300px] w-full" />
  }

  const chartData = formatData(data)

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="date" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Line type="linear" dataKey="users" stroke="hsl(var(--chart-1))" strokeWidth={2.5} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
