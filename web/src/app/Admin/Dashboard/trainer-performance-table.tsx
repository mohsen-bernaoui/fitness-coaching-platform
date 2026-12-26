import type React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"

interface TrainerPerformanceData {
  _id: string
  name: string
  clientCount: number
  workoutPlanCount: number
  mealPlanCount: number
  averageRating: number
  ratingCount: number
}

interface TrainerPerformanceTableProps {
  data: TrainerPerformanceData[]
  isLoading: boolean
}

export const TrainerPerformanceTable: React.FC<TrainerPerformanceTableProps> = ({ data, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Trainer Name</TableHead>
          <TableHead className="text-right">Clients</TableHead>
          <TableHead className="text-right">Workout Plans</TableHead>
          <TableHead className="text-right">Meal Plans</TableHead>
          <TableHead className="text-right">Rating</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center">
              No trainer data available
            </TableCell>
          </TableRow>
        ) : (
          data.map((trainer) => (
            <TableRow key={trainer._id}>
              <TableCell className="font-medium">{trainer.name}</TableCell>
              <TableCell className="text-right">{trainer.clientCount}</TableCell>
              <TableCell className="text-right">{trainer.workoutPlanCount}</TableCell>
              <TableCell className="text-right">{trainer.mealPlanCount}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  {trainer.averageRating ? (
                    <>
                      <Badge variant="outline">{trainer.averageRating.toFixed(1)}</Badge>
                      <span className="text-xs text-muted-foreground">({trainer.ratingCount})</span>
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">No ratings</span>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
