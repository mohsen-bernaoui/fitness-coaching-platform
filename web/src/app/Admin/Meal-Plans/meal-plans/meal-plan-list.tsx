

import { count } from "@/lib/utils";
import type React from "react"
import { useState } from "react"
import { useGetAllMealPlans } from "@/Hooks/Service/Admin/useAdminMealPlans"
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
import { MoreHorizontal, Search, Filter, Utensils, Calendar, Users } from "lucide-react"
import { MealPlanFilters } from "./meal-plan-filters"

export interface MealPlanData {
  _id: string
  Title: string
  Description?: string
  CreatedBy: any
  AssignedTo?: any[]
  DurationDays?: number
  TotalCalories?: number
  Macros?: {
    Protein: number
    Carbs: number
    Fats: number
  }
  Meals?: {
    MealType: "breakfast" | "lunch" | "dinner" | "snack"
    Name: string
    Description?: string
    Ingredients?: {
      Name: string
      Amount: number
      Unit: string
    }[]
    Calories?: number
    Protein?: number
    Carbs?: number
    Fats?: number
    PreparationTime?: number
    Instructions?: string[]
    ImageUrl?: string
  }[]
  IsPublic: boolean
  IsActive: boolean
  createdAt?: string
  updatedAt?: string
}

interface MealPlanListProps {
  onViewDetails: (plan: MealPlanData) => void
  onEditPlan: (plan: MealPlanData) => void
  onAssignPlan: (plan: MealPlanData) => void
  onDeletePlan: (plan: MealPlanData) => void
}

export const MealPlanList: React.FC<MealPlanListProps> = ({
  onViewDetails,
  onEditPlan,
  onAssignPlan,
  onDeletePlan,
}) => {
  const { data, isLoading } = useGetAllMealPlans()
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    calories: "",
    duration: "",
    status: "",
    createdBy: "",
  })

  const mealPlans = data?.MealPlans || []

  // Filter meal plans based on search term and filters
  const filteredMealPlans = mealPlans.filter((plan: MealPlanData) => {
    const matchesSearch =
      plan.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (plan.Description && plan.Description.toLowerCase().includes(searchTerm.toLowerCase()))

    // Apply additional filters
    const matchesCalories =
      !filters.calories ||
      (filters.calories === "low" && plan.TotalCalories !== undefined && plan.TotalCalories <= 1500) ||
      (filters.calories === "medium" &&
        plan.TotalCalories !== undefined &&
        plan.TotalCalories > 1500 &&
        plan.TotalCalories <= 2500) ||
      (filters.calories === "high" && plan.TotalCalories !== undefined && plan.TotalCalories > 2500)

    const matchesDuration =
      !filters.duration ||
      (filters.duration === "short" && plan.DurationDays !== undefined && plan.DurationDays <= 7) ||
      (filters.duration === "medium" &&
        plan.DurationDays !== undefined &&
        plan.DurationDays > 7 &&
        plan.DurationDays <= 14) ||
      (filters.duration === "long" && plan.DurationDays !== undefined && plan.DurationDays > 14)

    const matchesStatus =
      !filters.status ||
      (filters.status === "active" && plan.IsActive) ||
      (filters.status === "inactive" && !plan.IsActive)

    const matchesCreatedBy =
      !filters.createdBy ||
      (plan.CreatedBy &&
        typeof plan.CreatedBy !== "string" &&
        plan.CreatedBy.User &&
        `${plan.CreatedBy.User.FirstName || ""} ${plan.CreatedBy.User.LastName || ""}`
          .toLowerCase()
          .includes(filters.createdBy.toLowerCase()))

    return matchesSearch && matchesCalories && matchesDuration && matchesStatus && matchesCreatedBy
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
      calories: "",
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

  // Count total meals in a meal plan
  const getTotalMeals = (meals: any[] | undefined) => {
    return meals?.length || 0
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Utensils className="h-5 w-5" />
          All Meal Plans
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search meal plans by title or description"
              type="search"
              placeholder="Search meal plans by title or description..."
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
          <MealPlanFilters filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} />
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
                  <TableHead>Nutrition</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Meals</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMealPlans.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No meal plans found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredMealPlans.map((plan: MealPlanData) => (
                    <TableRow key={plan._id}>
                      <TableCell>
                        <div className="font-medium">{plan.Title}</div>
                        {plan.Description && (
                          <div className="text-xs text-muted-foreground line-clamp-1">{plan.Description}</div>
                        )}
                        <div className="mt-1 text-xs text-muted-foreground">By: {getTrainerName(plan.CreatedBy)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <Badge variant="outline" className="inline-flex w-fit justify-center">
                            {plan.TotalCalories ? `${plan.TotalCalories} kcal` : "Not specified"}
                          </Badge>
                          {plan.Macros && (
                            <span className="text-xs text-muted-foreground">
                              P: {plan.Macros.Protein || 0}g • C: {plan.Macros.Carbs || 0}g • F: {plan.Macros.Fats || 0}
                              g
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{plan.DurationDays ? `${plan.DurationDays} days` : "Not specified"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{getTotalMeals(plan.Meals)}</Badge>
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
