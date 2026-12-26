import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { LineChart, ArrowUpRight, Calendar, User } from "lucide-react"

interface TrainerProgressTrackingTabProps {
  progressTrackings: any[]
}

export const TrainerProgressTrackingTab: React.FC<TrainerProgressTrackingTabProps> = ({ progressTrackings }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress Tracking</CardTitle>
      </CardHeader>
      <CardContent>
        {progressTrackings.length === 0 ? (
          <div className="text-center py-6">
            <LineChart className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <h3 className="mt-4 text-lg font-medium">No progress data</h3>
            <p className="mt-2 text-sm text-muted-foreground">This trainer hasn't tracked any client progress yet.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>Body Fat</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {progressTrackings.map((tracking) => (
                <TableRow key={tracking._id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{tracking.Client.name || tracking.Client}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{new Date(tracking.Date).toLocaleDateString()}</span>
                    </div>
                  </TableCell>
                  <TableCell>{tracking.Weight ? `${tracking.Weight} kg` : "N/A"}</TableCell>
                  <TableCell>{tracking.BodyFatPercentage ? `${tracking.BodyFatPercentage}%` : "N/A"}</TableCell>
                  <TableCell>
                    <div className="max-w-[200px] truncate text-xs">{tracking.Notes || "No notes"}</div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="sr-only">View details</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
