import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  useGetUnassignedClients,
  useAssignClientsToTrainer,
} from "@/Hooks/Service/Trainer/Use-Client";
import { ArrowLeft, UserPlus } from "lucide-react";

export default function AddClientsPage() {
  const navigate = useNavigate();
  const { data: unassignedClientsResponse, isLoading } =
    useGetUnassignedClients();
  const assignClientsMutation = useAssignClientsToTrainer();
  const [selectedClients, setSelectedClients] = useState<string[]>([]);

  // Safely access the clients array from the response
  const clients = unassignedClientsResponse?.Clients ?? [];
  const clientsInfo = unassignedClientsResponse?.UserInformations ?? [];

  // Combine client data with their information
  const combinedClients = clients.map((client: any, index: number) => ({
    ...client,
    userInformation: clientsInfo[index] ?? {},
  }));

  const handleSelectClient = (clientId: string) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleAssignClients = async () => {
    if (selectedClients.length === 0) return;

    try {
      await assignClientsMutation.mutateAsync({ clientIds: selectedClients });
      navigate("/Trainer/Clients");
    } catch (error) {
      console.error("Failed to assign clients:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/Trainer/Clients")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">Add Clients</h1>
        </div>
        <Button
          onClick={handleAssignClients}
          disabled={
            selectedClients.length === 0 || assignClientsMutation.isLoading
          }
        >
          <UserPlus className="mr-2 h-4 w-4" />
          {assignClientsMutation.isLoading
            ? "Assigning..."
            : `Assign Selected (${selectedClients.length})`}
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-8">Loading unassigned clients...</div>
      ) : combinedClients.length === 0 ? (
        <Card>
          <CardContent className="py-10">
            <div className="text-center">
              <p className="text-muted-foreground">
                No unassigned clients available
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {combinedClients.map((client: any) => (
            <Card
              key={client._id}
              className={`cursor-pointer transition-all ${
                selectedClients.includes(client._id)
                  ? "border-primary ring-2 ring-primary/20"
                  : "hover:border-primary/50"
              }`}
              onClick={() => handleSelectClient(client._id)}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedClients.includes(client._id)}
                      onCheckedChange={() => handleSelectClient(client._id)}
                      className="h-5 w-5"
                    />
                    <Avatar>
                      <AvatarFallback>
                        {client.userInformation?.FirstName?.[0] ?? ""}
                        {client.userInformation?.LastName?.[0] ?? ""}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">
                        {client.userInformation?.FirstName ?? "N/A"}{" "}
                        {client.userInformation?.LastName ?? ""}
                      </CardTitle>
                      <CardDescription>
                        {client.userInformation?.Gender ?? "N/A"}
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Fitness Level:
                    </span>
                    <span className="font-medium">
                      {client.userInformation?.FitnessLevel ?? "Not specified"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Height:</span>
                    <span className="font-medium">
                      {client.userInformation?.Height ?? "N/A"} cm
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="font-medium">
                      {client.userInformation?.Weight ?? "N/A"} kg
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <div className="w-full flex flex-wrap gap-1">
                  {client.FitnessGoals?.map((goal: string, index: number) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {goal}
                    </Badge>
                  )) ?? (
                    <Badge
                      variant="outline"
                      className="text-xs text-muted-foreground"
                    >
                      No goals set
                    </Badge>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
