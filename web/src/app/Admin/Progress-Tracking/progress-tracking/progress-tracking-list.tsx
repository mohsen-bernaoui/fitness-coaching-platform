import type React from "react";
import { useState, useMemo } from "react";
import { useGetAllProgressTrackings } from "@/Hooks/Service/Admin/useAdminProgressTracking";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowUpDown,
  Calendar,
  User,
  Activity,
  LineChart,
  ArrowUpRight,
} from "lucide-react";
import { ProgressTrackingFilters } from "./progress-tracking-filters";

export interface ProgressTrackingData {
  _id: string;
  Client: {
    _id: string;
    User: string;
    name?: string;
  };
  Date: string;
  Weight?: number;
  BodyFatPercentage?: number;
  BodyMeasurements?: {
    Chest?: number;
    Waist?: number;
    Hips?: number;
    Arms?: number;
    Thighs?: number;
  };
  WorkoutProgress?: Array<{
    WorkoutPlan: string;
    CompletedExercises: Array<{
      ExerciseId: string;
      DateCompleted: string;
      SetsCompleted: number;
      RepsCompleted: number;
      WeightUsed: number;
      Notes?: string;
    }>;
  }>;
  NutritionProgress?: Array<{
    MealPlan: string;
    DateLogged: string;
    MealsConsumed: Array<{
      MealId: string;
      Portion: number;
    }>;
    WaterIntake?: number;
    CaloriesConsumed?: number;
  }>;
  Notes?: string;
  Photos?: string[];
  Mood?: "excellent" | "good" | "neutral" | "poor" | "terrible";
  EnergyLevel?: number;
  createdAt: string;
  updatedAt: string;
}

interface ProgressTrackingListProps {
  onViewDetails: (tracking: ProgressTrackingData) => void;
  onEditTracking: (tracking: ProgressTrackingData) => void;
  onDeleteTracking: (tracking: ProgressTrackingData) => void;
}

export const ProgressTrackingList: React.FC<ProgressTrackingListProps> = ({
  onViewDetails,
  onEditTracking,
  onDeleteTracking,
}) => {
  const { data, isLoading } = useGetAllProgressTrackings();
  const [filters, setFilters] = useState({
    clientName: "",
    dateRange: {
      from: undefined as Date | undefined,
      to: undefined as Date | undefined,
    },
    hasMeasurements: false,
    hasWorkoutData: false,
    hasNutritionData: false,
  });

  const filteredTrackings = useMemo(() => {
    if (!data?.ProgressTrackings) return [];

    return data.ProgressTrackings.filter((tracking: ProgressTrackingData) => {
      // Filter by client name
      if (
        filters.clientName &&
        !tracking.Client.name
          ?.toLowerCase()
          .includes(filters.clientName.toLowerCase())
      ) {
        return false;
      }

      // Filter by date range
      if (
        filters.dateRange.from &&
        new Date(tracking.Date) < filters.dateRange.from
      ) {
        return false;
      }
      if (
        filters.dateRange.to &&
        new Date(tracking.Date) > filters.dateRange.to
      ) {
        return false;
      }

      // Filter by having measurements
      if (
        filters.hasMeasurements &&
        (!tracking.BodyMeasurements ||
          (!tracking.BodyMeasurements.Chest &&
            !tracking.BodyMeasurements.Waist &&
            !tracking.BodyMeasurements.Hips &&
            !tracking.BodyMeasurements.Arms &&
            !tracking.BodyMeasurements.Thighs))
      ) {
        return false;
      }

      // Filter by having workout data
      if (
        filters.hasWorkoutData &&
        (!tracking.WorkoutProgress || tracking.WorkoutProgress.length === 0)
      ) {
        return false;
      }

      // Filter by having nutrition data
      if (
        filters.hasNutritionData &&
        (!tracking.NutritionProgress || tracking.NutritionProgress.length === 0)
      ) {
        return false;
      }

      return true;
    });
  }, [data?.ProgressTrackings, filters]);

  const getMoodColor = (mood?: string) => {
    switch (mood) {
      case "excellent":
        return "bg-green-100 text-green-800 border-green-300";
      case "good":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "neutral":
        return "bg-gray-100 text-gray-800 border-gray-300";
      case "poor":
        return "bg-orange-100 text-orange-800 border-orange-300";
      case "terrible":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <ProgressTrackingFilters filters={filters} setFilters={setFilters} />
        <div className="rounded-md border">
          <div className="space-y-2 p-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProgressTrackingFilters filters={filters} setFilters={setFilters} />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[180px]">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>Client</span>
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Date</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-1 h-6 w-6 p-0"
                  >
                    <ArrowUpDown className="h-3 w-3" />
                    <span className="sr-only">Sort by date</span>
                  </Button>
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1">
                  <Activity className="h-4 w-4" />
                  <span>Metrics</span>
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1">
                  <LineChart className="h-4 w-4" />
                  <span>Progress Data</span>
                </div>
              </TableHead>
              <TableHead>Mood & Energy</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTrackings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No progress tracking data found.
                </TableCell>
              </TableRow>
            ) : (
              filteredTrackings.map((tracking: ProgressTrackingData) => (
                <TableRow key={tracking._id} className="group">
                  <TableCell className="font-medium">
                    {tracking.Client.name || "Unknown Client"}
                  </TableCell>
                  <TableCell>
                    {new Date(tracking.Date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {tracking.Weight && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            Weight:
                          </span>
                          <Badge variant="outline">{tracking.Weight} kg</Badge>
                        </div>
                      )}
                      {tracking.BodyFatPercentage && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            Body Fat:
                          </span>
                          <Badge variant="outline">
                            {tracking.BodyFatPercentage}%
                          </Badge>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      {tracking.WorkoutProgress &&
                        tracking.WorkoutProgress.length > 0 && (
                          <Badge variant="secondary" className="w-fit">
                            {tracking.WorkoutProgress.length} workout
                            {tracking.WorkoutProgress.length > 1 ? "s" : ""}
                          </Badge>
                        )}
                      {tracking.NutritionProgress &&
                        tracking.NutritionProgress.length > 0 && (
                          <Badge variant="secondary" className="w-fit">
                            {tracking.NutritionProgress.length} meal log
                            {tracking.NutritionProgress.length > 1 ? "s" : ""}
                          </Badge>
                        )}
                      {tracking.BodyMeasurements &&
                        (tracking.BodyMeasurements.Chest ||
                          tracking.BodyMeasurements.Waist ||
                          tracking.BodyMeasurements.Hips ||
                          tracking.BodyMeasurements.Arms ||
                          tracking.BodyMeasurements.Thighs) && (
                          <Badge variant="secondary" className="w-fit">
                            Body measurements
                          </Badge>
                        )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {tracking.Mood && (
                        <Badge
                          variant="outline"
                          className={`capitalize ${getMoodColor(
                            tracking.Mood
                          )}`}
                        >
                          {tracking.Mood}
                        </Badge>
                      )}
                      {tracking.EnergyLevel && (
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            Energy:
                          </span>
                          <div className="h-2 w-16 rounded-full bg-gray-200">
                            <div
                              className="h-2 rounded-full bg-primary"
                              style={{
                                width: `${(tracking.EnergyLevel / 10) * 100}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewDetails(tracking)}
                        className="h-8 w-8"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        <span className="sr-only">View details</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEditTracking(tracking)}
                        className="h-8 w-8"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                          <path d="m15 5 4 4" />
                        </svg>
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDeleteTracking(tracking)}
                        className="h-8 w-8 text-destructive"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
