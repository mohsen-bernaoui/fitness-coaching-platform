

import { count } from "@/lib/utils";
import type React from "react"
import { useState } from "react"
import { useGetAllWorkoutPlans } from "@/Hooks/Service/Admin/useAdminWorkoutPlans"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { MoreHorizontal, Search, Filter, Calendar, Users, Dumbbell } from "lucide-react"
import { WorkoutPlanFilters } from "./workout-plan-filters"

export interface WorkoutPlanData {
  _id: string
  Title: string
  Description?: string
  CreatedBy: any
  AssignedTo?: any[]
  DurationWeeks?: number
  Difficulty?: "beginner" | "intermediate" | "advanced"
  Exercises?: {
    Name: string
    Description?: string
    Sets?: number
    Reps?: number
    Duration?: number
    RestPeriod?: number
    VideoUrl?: string
    ImageUrl?: string
    MuscleGroups?: string[]
  }[]
  IsPublic: boolean
  IsActive: boolean
  createdAt?: string
  updatedAt?: string
}

interface WorkoutPlanListProps {
  onViewDetails: (plan: WorkoutPlanData) => void
  onEditPlan: (plan: WorkoutPlanData) => void
  onAssignPlan: (plan: WorkoutPlanData) => void
  onDeletePlan: (plan: WorkoutPlanData) => void
}

export const WorkoutPlanList: React.FC<WorkoutPlanListProps> = ({
  onViewDetails,
  onEditPlan,
  onAssignPlan,
  onDeletePlan,
}) => {
  const { data, isLoading } = useGetAllWorkoutPlans()
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    difficulty: "",
    duration: "",
    status: "",
    createdBy: "",
  })

  const workoutPlans = data?.WorkoutPlans || []

  // Filter workout plans based on search term and filters
  const filteredWorkoutPlans = workoutPlans.filter((plan: WorkoutPlanData) => {
    const matchesSearch =
      plan.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (plan.Description && plan.Description.toLowerCase().includes(searchTerm.toLowerCase()))

    // Apply additional filters
    const matchesDifficulty = !filters.difficulty || plan.Difficulty === filters.difficulty

    const matchesDuration =
      !filters.duration ||
      (filters.duration === "short" && plan.DurationWeeks !== undefined && plan.DurationWeeks <= 4) ||
      (filters.duration === "medium" &&
        plan.DurationWeeks !== undefined &&
        plan.DurationWeeks > 4 &&
        plan.DurationWeeks <= 8) ||
      (filters.duration === "long" && plan.DurationWeeks !== undefined && plan.DurationWeeks > 8)

    const matchesStatus =
      !filters.status ||
      (filters.status === "active" && plan.IsActive) ||
      (filters.status === "inactive" && !plan.IsActive)

    const matchesCreatedBy =
      !filters.createdBy ||
      (plan.CreatedBy &&
        typeof plan.CreatedBy !== "string" &&
        plan.CreatedBy.User &&
        `${plan.CreatedBy.User.FirstName} ${plan.CreatedBy.User.LastName}`
          .toLowerCase()
          .includes(filters.createdBy.toLowerCase()))

    return matchesSearch && matchesDifficulty && matchesDuration && matchesStatus && matchesCreatedBy
  })

  const toggleFilters = () => setShowFilters(!showFilters)

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters({
      ...filters,
      [filterName]: value,
    })
  }

  const clearFilters = () => {
    setFilters({
      difficulty: "",
      duration: "",
      status: "",
      createdBy: "",
    })
  }

  const getTrainerName = (createdBy: any) => {
    if (!createdBy) return "Unknown"
    if (typeof createdBy === "string") return createdBy
    if (createdBy.User && typeof createdBy.User !== "string") {
      return `${createdBy.User.FirstName || ""} ${createdBy.User.LastName || ""}`
    }
    return "Unknown"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5" />
          All Workout Plans
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search workout plans by title or description"
              type="search"
              placeholder="Search workout plans by title or description..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="w-full md:w-auto" onClick={toggleFilters}>
            <Filter className="mr-2 h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        {showFilters && (
          <WorkoutPlanFilters filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} />
        )}

        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Exercises</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWorkoutPlans.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No workout plans found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredWorkoutPlans.map((plan: WorkoutPlanData) => (
                    <TableRow key={plan._id}>
                      <TableCell>
                        <div className="font-medium">{plan.Title}</div>
                        {plan.Description && (
                          <div className="text-xs text-muted-foreground line-clamp-1">{plan.Description}</div>
                        )}
                        <div className="mt-1 text-xs text-muted-foreground">By: {getTrainerName(plan.CreatedBy)}</div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`capitalize ${
                            plan.Difficulty === "beginner"
                              ? "border-green-500 text-green-700"
                              : plan.Difficulty === "intermediate"
                                ? "border-yellow-500 text-yellow-700"
                                : plan.Difficulty === "advanced"
                                  ? "border-red-500 text-red-600"
                                  : ""
                          }`}
                        >
                          {plan.Difficulty || "Not set"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{plan.DurationWeeks ? `${plan.DurationWeeks} weeks` : "Not specified"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{plan.Exercises?.length || 0}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-muted-foreground" />
                          <Badge variant="outline">{count(plan.AssignedTo?.length ?? 0, "client")}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={plan.IsActive ? "default" : "secondary"}>
                          {plan.IsActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onViewDetails(plan)}>View details</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEditPlan(plan)}>Edit plan</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => onAssignPlan(plan)}>Assign to clients</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => onDeletePlan(plan)}>
                              Delete plan
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
