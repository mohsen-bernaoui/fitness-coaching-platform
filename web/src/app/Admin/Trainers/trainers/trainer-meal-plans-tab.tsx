import { count } from "@/lib/utils";
import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Utensils, Users, ArrowUpRight, Calendar } from "lucide-react"

interface TrainerMealPlansTabProps {
  mealPlans: any[]
}

export const TrainerMealPlansTab: React.FC<TrainerMealPlansTabProps> = ({ mealPlans }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Plans</CardTitle>
      </CardHeader>
      <CardContent>
        {mealPlans.length === 0 ? (
          <div className="text-center py-6">
            <Utensils className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <h3 className="mt-4 text-lg font-medium">No meal plans</h3>
            <p className="mt-2 text-sm text-muted-foreground">This trainer hasn't created any meal plans yet.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Calories</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mealPlans.map((plan) => (
                <TableRow key={plan._id}>
                  <TableCell>
                    <div className="font-medium">{plan.Title}</div>
                    {plan.Description && (
                      <div className="text-xs text-muted-foreground line-clamp-1">{plan.Description}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span>{plan.TotalCalories ? `${plan.TotalCalories} kcal` : "Not specified"}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{plan.DurationDays ? `${plan.DurationDays} days` : "Not specified"}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-muted-foreground" />
                      <Badge variant="secondary">{count(plan.AssignedTo?.length ?? 0, "client")}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={plan.IsActive ? "default" : "secondary"}>
                      {plan.IsActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="sr-only">View plan</span>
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
