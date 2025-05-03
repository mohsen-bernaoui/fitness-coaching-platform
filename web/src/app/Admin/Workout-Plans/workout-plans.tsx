import type React from "react";
import { useState } from "react";
import { useGetAllWorkoutPlans } from "@/Hooks/Service/Admin/useAdminWorkoutPlans";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal, Search, Dumbbell, Filter } from "lucide-react";

export const WorkoutPlansPage: React.FC = () => {
  const { data, isLoading } = useGetAllWorkoutPlans();
  const [searchTerm, setSearchTerm] = useState("");

  const workoutPlans = data?.WorkoutPlans ?? [];

  // Filter workout plans based on search term
  const filteredWorkoutPlans = workoutPlans.filter((plan) => {
    return plan.Title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workout Plans</h1>
          <p className="text-muted-foreground">
            Manage and view all workout plans in the system.
          </p>
        </div>
        <Button>
          <Dumbbell className="mr-2 h-4 w-4" />
          Create Workout Plan
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Workout Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search workout plans..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="w-full md:w-auto">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>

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
                    <TableHead>Created By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWorkoutPlans.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No workout plans found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredWorkoutPlans.map((plan) => (
                      <TableRow key={plan._id}>
                        <TableCell className="font-medium">
                          {plan.Title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {plan.Difficulty ?? "Not set"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {plan.DurationWeeks
                            ? `${plan.DurationWeeks} weeks`
                            : "Not specified"}
                        </TableCell>
                        <TableCell>
                          {plan.CreatedBy
                            ? typeof plan.CreatedBy === "string"
                              ? plan.CreatedBy
                              : `${plan.CreatedBy.User?.FirstName ?? ""} ${
                                  plan.CreatedBy.User?.LastName ?? ""
                                }`
                            : "Unknown"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={plan.IsActive ? "default" : "secondary"}
                          >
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
                              <DropdownMenuItem>View details</DropdownMenuItem>
                              <DropdownMenuItem>Edit plan</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                Assign to clients
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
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
    </div>
  );
};
