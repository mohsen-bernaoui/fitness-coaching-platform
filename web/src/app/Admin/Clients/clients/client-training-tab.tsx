import type React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Dumbbell,
  Utensils,
  LineChart,
  UserCog,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  useAssignTrainer,
  useUnassignTrainer,
  useGetClientById,
} from "@/Hooks/Service/Admin/useAdminClients";
import { useGetAllTrainers } from "@/Hooks/Service/Admin/useAdminTrainers";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ClientTrainingTabProps {
  clientId: string;
}

export const ClientTrainingTab: React.FC<ClientTrainingTabProps> = ({
  clientId,
}) => {
  const { data: trainerData } = useGetAllTrainers();
  const trainerName = (trainer: any) => {
    const info = trainerData?.TrainerInformations?.find((entry: any) => entry.User === trainer.User);
    return info ? `${info.FirstName} ${info.LastName}` : trainer.Specialty;
  };
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const assignTrainer = useAssignTrainer();
  const unassignTrainer = useUnassignTrainer();
  const { data: clientData, isLoading } = useGetClientById(clientId);

  const handleAssignTrainer = (selectedTrainerId: string) => {
    assignTrainer.mutate({ clientId, trainerId: selectedTrainerId });
  };

  const handleUnassignTrainer = () => {
    unassignTrainer.mutate(clientId);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (isLoading || !clientData) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-200px)] pr-4">
      <div className="space-y-4">
        {/* Trainer Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <UserCog className="h-5 w-5" />
              <CardTitle>Trainer Information</CardTitle>
            </div>
            {clientData.Trainer ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleUnassignTrainer}
              >
                Unassign Trainer
              </Button>
            ) : (
              <select
                aria-label="Assign a trainer"
                className="h-9 rounded-md border bg-background px-3 text-sm"
                value=""
                disabled={assignTrainer.isLoading}
                onChange={(event) => handleAssignTrainer(event.target.value)}
              >
                <option value="" disabled>
                  Assign a trainer
                </option>
                {trainerData?.Trainers?.map((trainer: any) => (
                  <option key={trainer._id} value={trainer._id}>
                    {trainerName(trainer)}
                  </option>
                ))}
              </select>
            )}
          </CardHeader>
          <CardContent className="p-4">
            {clientData.Trainer ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p>
                    {clientData.TrainerInformation?.FirstName}{" "}
                    {clientData.TrainerInformation?.LastName}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Specialty</p>
                  <p>{clientData.Trainer?.Specialty}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p>{clientData.Trainer?.ExperienceYears} years</p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">No trainer assigned</p>
            )}
          </CardContent>
        </Card>

        {/* Client Info Section */}
        <Card>
          <CardHeader
            className="flex flex-row items-center justify-between p-4 cursor-pointer"
            onClick={() => toggleSection("clientInfo")}
          >
            <div className="flex items-center gap-2">
              <UserCog className="h-5 w-5" />
              <CardTitle>Client Details</CardTitle>
            </div>
            {expandedSection === "clientInfo" ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </CardHeader>
          {expandedSection === "clientInfo" && (
            <CardContent className="p-4 pt-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p>
                    {clientData.ClientInformation?.FirstName}{" "}
                    {clientData.ClientInformation?.LastName}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p>{clientData.ClientInformation?.Gender}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Height</p>
                  <p>{clientData.ClientInformation?.Height} cm</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Weight</p>
                  <p>{clientData.ClientInformation?.Weight} kg</p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Fitness Goals</p>
                <div className="flex flex-wrap gap-2">
                  {clientData.Client?.FitnessGoals?.map(
                    (goal: string, index: number) => (
                      <Badge key={index} variant="outline">
                        {goal}
                      </Badge>
                    )
                  )}
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Workout Plans Section */}
        <Card>
          <CardHeader
            className="flex flex-row items-center justify-between p-4 cursor-pointer"
            onClick={() => toggleSection("workoutPlans")}
          >
            <div className="flex items-center gap-2">
              <Dumbbell className="h-5 w-5" />
              <CardTitle>
                Workout Plans ({clientData.WorkoutPlans?.length ?? 0})
              </CardTitle>
            </div>
            {expandedSection === "workoutPlans" ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </CardHeader>
          {expandedSection === "workoutPlans" &&
            clientData.WorkoutPlans?.length > 0 && (
              <CardContent className="p-4 pt-0 space-y-4">
                {clientData.WorkoutPlans.map((plan: any) => (
                  <div key={plan._id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{plan.Title}</h3>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline" className="capitalize">
                            {plan.Difficulty}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {plan.DurationWeeks} weeks
                          </span>
                        </div>
                      </div>
                    </div>
                    {plan.Exercises?.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-muted-foreground mb-1">
                          Exercises:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {plan.Exercises.slice(0, 3).map(
                            (ex: any, i: number) => (
                              <Badge key={i} variant="secondary">
                                {ex.Name}
                              </Badge>
                            )
                          )}
                          {plan.Exercises.length > 3 && (
                            <Badge variant="secondary">
                              +{plan.Exercises.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            )}
        </Card>

        {/* Meal Plans Section */}
        <Card>
          <CardHeader
            className="flex flex-row items-center justify-between p-4 cursor-pointer"
            onClick={() => toggleSection("mealPlans")}
          >
            <div className="flex items-center gap-2">
              <Utensils className="h-5 w-5" />
              <CardTitle>
                Meal Plans ({clientData.MealPlans?.length ?? 0})
              </CardTitle>
            </div>
            {expandedSection === "mealPlans" ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </CardHeader>
          {expandedSection === "mealPlans" &&
            clientData.MealPlans?.length > 0 && (
              <CardContent className="p-4 pt-0 space-y-4">
                {clientData.MealPlans.map((plan: any) => (
                  <div key={plan._id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{plan.Title}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">
                            {plan.DurationDays} days
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {plan.TotalCalories} kcal/day
                          </span>
                        </div>
                      </div>
                    </div>
                    {plan.Meals?.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-muted-foreground mb-1">
                          Meals:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {plan.Meals.slice(0, 3).map(
                            (meal: any, i: number) => (
                              <Badge key={i} variant="secondary">
                                {meal.MealType}: {meal.Name}
                              </Badge>
                            )
                          )}
                          {plan.Meals.length > 3 && (
                            <Badge variant="secondary">
                              +{plan.Meals.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            )}
        </Card>

        {/* Progress Tracking Section */}
        <Card>
          <CardHeader
            className="flex flex-row items-center justify-between p-4 cursor-pointer"
            onClick={() => toggleSection("progress")}
          >
            <div className="flex items-center gap-2">
              <LineChart className="h-5 w-5" />
              <CardTitle>
                Progress Tracking ({clientData.ProgressTrackings?.length || 0})
              </CardTitle>
            </div>
            {expandedSection === "progress" ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </CardHeader>
          {expandedSection === "progress" &&
            clientData.ProgressTrackings?.length > 0 && (
              <CardContent className="p-4 pt-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="pb-2 text-left">Date</th>
                        <th className="pb-2 text-left">Weight</th>
                        <th className="pb-2 text-left">Body Fat</th>
                        <th className="pb-2 text-left">Measurements</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientData.ProgressTrackings.slice(0, 5).map(
                        (entry: any) => (
                          <tr key={entry._id} className="border-b">
                            <td className="py-3">
                              {new Date(entry.Date).toLocaleDateString()}
                            </td>
                            <td className="py-3">{entry.Weight} kg</td>
                            <td className="py-3">{entry.BodyFatPercentage}%</td>
                            <td className="py-3">
                              {entry.BodyMeasurements
                                ? `Chest: ${entry.BodyMeasurements.Chest}cm, Waist: ${entry.BodyMeasurements.Waist}cm`
                                : "No measurements"}
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            )}
        </Card>
      </div>
    </ScrollArea>
  );
};
