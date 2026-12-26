import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetMealPlans } from "@/Hooks/Service/Trainer/Use-MealPlan";
import { useGetClients } from "@/Hooks/Service/Trainer/Use-Client";
import { AssignMealPlan } from "./assign-meal-plan";
import { RemoveMealPlan } from "./remove-meal-plan";
import { Skeleton } from "@/components/ui/skeleton";

interface MealPlanClientManagementProps {
  mealPlanId: string;
}

interface Client {
  _id: string;
  User: string; // This is the user ID
  UserInfo?: {
    FirstName: string;
    LastName: string;
  };
}

export function MealPlanClientManagement({
  mealPlanId,
}: MealPlanClientManagementProps) {
  const { data: mealPlansData, isLoading: isLoadingMealPlans } =
    useGetMealPlans();
  const { data: clientsData, isLoading: isLoadingClients } = useGetClients();
  const [mealPlan, setMealPlan] = useState<any>(null);
  const [assignedClients, setAssignedClients] = useState<Client[]>([]);
  const [availableClients, setAvailableClients] = useState<Client[]>([]);

  // Combine and process data when loaded
  useEffect(() => {
    if (mealPlansData?.MealPlan && clientsData) {
      const plan = mealPlansData.MealPlan.find(
        (p: any) => p._id === mealPlanId
      );
      if (plan) {
        setMealPlan(plan);

        // Create a map of user information for quick lookup
        const userInfoMap = new Map();
        clientsData.UserInformations?.forEach((info: any) => {
          userInfoMap.set(info.User, {
            FirstName: info.FirstName,
            LastName: info.LastName,
          });
        });

        // Map assigned clients with their user information
        const clientsWithInfo =
          plan.AssignedTo?.map((clientId: string) => {
            const client = clientsData.Clients?.find(
              (c: any) => c._id === clientId
            );

            return {
              _id: clientId,
              User: client?.User || "",
              UserInfo: userInfoMap.get(client?.User),
            };
          }).filter((client) => client && client.UserInfo) || []; // Only include clients with user info

        setAssignedClients(clientsWithInfo);

        // Get available clients (unassigned)
        const assignedClientIds = new Set(plan.AssignedTo || []);
        const available =
          clientsData.Clients?.filter(
            (client: any) => !assignedClientIds.has(client._id)
          )
            ?.map((client: any) => ({
              _id: client._id,
              User: client.User,
              UserInfo: userInfoMap.get(client.User),
            }))
            ?.filter((client) => client.UserInfo) || []; // Only include clients with user info

        setAvailableClients(available);
      }
    }
  }, [mealPlansData, clientsData, mealPlanId]);

  const handleAssignmentSuccess = (clientId: string) => {
    const newClient = availableClients.find((c) => c._id === clientId);
    if (newClient) {
      setAssignedClients((prev) => [...prev, newClient]);
      setAvailableClients((prev) => prev.filter((c) => c._id !== clientId));
    }
  };

  const handleRemovalSuccess = (clientId: string) => {
    const removedClient = assignedClients.find((c) => c._id === clientId);
    if (removedClient) {
      setAssignedClients((prev) => prev.filter((c) => c._id !== clientId));
      setAvailableClients((prev) => [...prev, removedClient]);
    }
  };

  if (isLoadingMealPlans || isLoadingClients) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <Skeleton className="h-6 w-3/4" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!mealPlan) {
    return (
      <Card>
        <CardContent className="text-center py-4">
          Meal plan not found
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Client Management for {mealPlan.Title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Assigned Clients</h3>
            <AssignMealPlan
              mealPlanId={mealPlanId}
              clients={availableClients}
              onSuccess={handleAssignmentSuccess}
            />
          </div>

          {assignedClients.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No clients assigned to this meal plan
            </div>
          ) : (
            <div className="space-y-2">
              {assignedClients.map((client) => (
                <div
                  key={client._id}
                  className="flex justify-between items-center p-3 border rounded-md"
                >
                  <div>
                    {client.UserInfo?.FirstName} {client.UserInfo?.LastName}
                  </div>
                  <RemoveMealPlan
                    mealPlanId={mealPlanId}
                    clientId={client._id}
                    clientName={`${client.UserInfo?.FirstName} ${client.UserInfo?.LastName}`}
                    onSuccess={() => handleRemovalSuccess(client._id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
