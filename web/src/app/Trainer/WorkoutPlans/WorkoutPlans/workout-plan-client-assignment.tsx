import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useManageClientWorkoutPlan,
  useGetClientsWithWorkoutPlan,
  useGetAllClientsWorkoutPlans,
} from "@/Hooks/Service/Trainer/Use-WorkoutPlans";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus, UserMinus, Loader2 } from "lucide-react";

interface Client {
  _id: string;
  User: {
    _id: string;
    Email: string;
    UserInformation?: string;
  };
}

interface ClientWithPlans {
  Client: Client;
  ClientInformation?: {
    _id: string;
    FirstName: string;
    LastName: string;
    User: string;
  };
  WorkoutPlans: any[];
}

interface WorkoutPlanClientAssignmentProps {
  readonly workoutPlanId: string;
  readonly workoutPlanTitle: string;
}

export function WorkoutPlanClientAssignment({
  workoutPlanId,
  workoutPlanTitle,
}: WorkoutPlanClientAssignmentProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("assigned");

  // Get clients assigned to this workout plan
  const {
    data: assignedClientsData,
    isLoading: isLoadingAssigned,
    error: assignedError,
    refetch: refetchAssigned,
  } = useGetClientsWithWorkoutPlan(workoutPlanId);

  // Get all clients with their workout plans
  const {
    data: allClientsData,
    isLoading: isLoadingAll,
    error: allError,
    refetch: refetchAll,
  } = useGetAllClientsWorkoutPlans();

  // Mutation for assigning/removing clients
  const manageClientWorkoutPlan = useManageClientWorkoutPlan();

  // Reset selected clients when tab changes
  useEffect(() => {
    setSelectedClients([]);
  }, [activeTab]);

  // Extract and process assigned clients with their information
  const assignedClients = (assignedClientsData?.Clients || []).map(
    (client: any) => {
      const clientInfo = assignedClientsData.UserInformations?.find(
        (info: any) => info.User === client.User._id
      );
      return {
        Client: client,
        ClientInformation: clientInfo,
        WorkoutPlans: client.WorkoutPlans || [],
      };
    }
  );

  // Extract and process all clients with their information
  const allClients = (allClientsData?.Clients || []).map((clientData: any) => ({
    Client: clientData.Client,
    ClientInformation: clientData.ClientInformation,
    WorkoutPlans: clientData.WorkoutPlans || [],
  }));

  // Filter out clients already assigned to this plan to get unassigned clients
  const unassignedClients = allClients.filter((client: ClientWithPlans) => {
    return !client.WorkoutPlans.some((plan: any) => plan._id === workoutPlanId);
  });

  // Filter clients based on search query
  const filterClients = (clients: ClientWithPlans[]) => {
    if (!searchQuery) return clients;

    return clients.filter((client) => {
      if (!client.ClientInformation) return false;
      const fullName =
        `${client.ClientInformation.FirstName} ${client.ClientInformation.LastName}`.toLowerCase();
      return fullName.includes(searchQuery.toLowerCase());
    });
  };

  // Handle client selection
  const toggleClientSelection = (clientId: string) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  // Handle assign/remove action
  const handleManageClients = async (action: "assign" | "remove") => {
    if (selectedClients.length === 0) return;

    try {
      await manageClientWorkoutPlan.mutateAsync({
        workoutPlanId,
        clientIds: selectedClients,
        action,
      });

      // Reset selection and refetch data
      setSelectedClients([]);
      refetchAssigned();
      refetchAll();
    } catch (error) {
      console.error("Error managing clients:", error);
    }
  };

  // Render client list
  const renderClientList = (
    clients: ClientWithPlans[],
    action: "assign" | "remove"
  ) => {
    const filteredClients = filterClients(clients).filter(
      (client) => client.Client && client.ClientInformation
    );

    if (filteredClients.length === 0) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          {action === "assign"
            ? "No clients available to assign"
            : "No clients assigned to this plan"}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {filteredClients.map(({ Client, ClientInformation }) => (
          <div
            key={Client._id}
            className="flex items-center justify-between p-3 rounded-md border"
          >
            <div className="flex items-center gap-3">
              <Checkbox
                id={`client-${Client._id}`}
                checked={selectedClients.includes(Client._id)}
                onCheckedChange={() => toggleClientSelection(Client._id)}
              />
              <div>
                <p className="font-medium">
                  {ClientInformation?.FirstName} {ClientInformation?.LastName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {Client.User?.Email}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Loading states
  if (isLoadingAssigned || isLoadingAll) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  // Error states
  if (assignedError || allError) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8 text-destructive">
            Error loading client data. Please try again.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <CardTitle>Manage Clients</CardTitle>
            <CardDescription>
              Assign or remove clients from{" "}
              <Badge variant="outline">{workoutPlanTitle}</Badge>
            </CardDescription>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search clients"
              placeholder="Search clients..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="assigned">Assigned Clients</TabsTrigger>
            <TabsTrigger value="unassigned">Available Clients</TabsTrigger>
          </TabsList>

          <TabsContent value="assigned" className="space-y-4">
            {renderClientList(assignedClients, "remove")}

            {selectedClients.length > 0 && (
              <div className="flex justify-end pt-4">
                <Button
                  variant="destructive"
                  onClick={() => handleManageClients("remove")}
                  disabled={manageClientWorkoutPlan.isLoading}
                >
                  {manageClientWorkoutPlan.isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <UserMinus className="mr-2 h-4 w-4" />
                  )}
                  Remove Selected Clients
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="unassigned" className="space-y-4">
            {renderClientList(unassignedClients, "assign")}

            {selectedClients.length > 0 && (
              <div className="flex justify-end pt-4">
                <Button
                  onClick={() => handleManageClients("assign")}
                  disabled={manageClientWorkoutPlan.isLoading}
                >
                  {manageClientWorkoutPlan.isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <UserPlus className="mr-2 h-4 w-4" />
                  )}
                  Assign Selected Clients
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
