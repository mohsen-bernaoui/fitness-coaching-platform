

import { count } from "@/lib/utils";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetClients } from "@/Hooks/Service/Trainer/Use-Client";
import { ClientModal } from "./client-modal";
import { useGetClientMealPlans } from "@/Hooks/Service/Trainer/Use-MealPlan";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Link } from "react-router-dom";

interface ClientsListProps {
  readonly limit?: number;
}

export function ClientsList({ limit }: ClientsListProps) {
  const { data: clientsResponse, isLoading, error } = useGetClients();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [mealPlanClientId, setMealPlanClientId] = useState<string | null>(null);

  // Safely access the clients array from the response
  const clients = clientsResponse?.Clients ?? [];
  const clientInfo = clientsResponse?.UserInformations ?? [];

  // Combine client data with their information
  const combinedClients = clients.map((client: any) => ({
    ...client,
    UserInformation: clientInfo.find((info: any) => info.User === client.User) ?? {},
  }));

  // Filter clients based on search query
  const filteredClients = combinedClients.filter((client) =>
    `${client.UserInformation?.FirstName ?? ""} ${
      client.UserInformation?.LastName ?? ""
    }`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  // Limit the number of clients shown if limit is provided
  const displayedClients = limit
    ? filteredClients.slice(0, limit)
    : filteredClients;

  // Find the selected client and their information
  const selectedClient = clients.find(
    (client) => client._id === selectedClientId
  );
  const selectedClientInfo = clientInfo.find(
    (info: any) => info.User === selectedClient?.User
  );

  // Modal handlers
  const openClientModal = (clientId: string) => {
    setSelectedClientId(clientId);
  };

  const closeClientModal = () => {
    setSelectedClientId(null);
  };

  const openMealPlanModal = (clientId: string) => {
    setMealPlanClientId(clientId);
  };

  const closeMealPlanModal = () => {
    setMealPlanClientId(null);
  };

  if (isLoading) {
    return <div className="text-center py-4">Loading clients...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">Error loading clients</div>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Clients</CardTitle>
              <CardDescription>
                {limit ? "Your recent clients" : "Manage your clients"}
              </CardDescription>
            </div>
            {!limit && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search clients..."
                  aria-label="Search clients"
                  className="w-full rounded-md border border-input px-3 py-2 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {displayedClients.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground">
                No clients found
              </div>
            ) : (
              displayedClients.map((client) => (
                <div
                  key={client._id}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {client.UserInformation?.FirstName?.[0] ?? ""}
                        {client.UserInformation?.LastName?.[0] ?? ""}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">
                        {client.UserInformation?.FirstName ?? "N/A"}{" "}
                        {client.UserInformation?.LastName ?? ""}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{client.UserInformation?.Gender ?? "N/A"}</span>
                        <span>•</span>
                        <span>
                          {client.FitnessGoals?.[0] ?? "No goals set"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {client.lastActive &&
                      new Date(client.lastActive).toDateString() ===
                        new Date().toDateString() && (
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 hover:bg-green-50"
                        >
                          Active Today
                        </Badge>
                      )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openClientModal(client._id)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openMealPlanModal(client._id)}
                    >
                      Meal Plan
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Client Details Modal */}
      <ClientModal
        isOpen={!!selectedClientId}
        onClose={closeClientModal}
        client={selectedClient}
        clientInfo={selectedClientInfo}
      />

      {/* Meal Plan Modal */}
      <MealPlanModal
        clientId={mealPlanClientId}
        isOpen={!!mealPlanClientId}
        onClose={closeMealPlanModal}
      />
    </>
  );
}

interface MealPlanModalProps {
  clientId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

function MealPlanModal({ clientId, isOpen, onClose }: MealPlanModalProps) {
  const { data, isLoading, error } = useGetClientMealPlans(clientId || "");

  if (!clientId) return null;

  const mealPlans = data?.MealPlans ?? [];
  const clientInfo = data?.ClientInformation;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Meal Plans for {clientInfo?.FirstName} {clientInfo?.LastName}
          </DialogTitle>
        </DialogHeader>
        <div className="max-h-[70vh] overflow-y-auto">
          {isLoading ? (
            <div className="text-center py-4">Loading meal plans...</div>
          ) : error ? (
            <div className="text-center py-4 text-red-500">
              Error loading meal plans
            </div>
          ) : mealPlans.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No meal plans assigned to this client
            </div>
          ) : (
            <div className="space-y-4">
              {mealPlans.map((plan) => (
                <div
                  key={plan._id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-medium">{plan.Title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {plan.Description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{plan.DurationDays} days</span>
                      <span>•</span>
                      <span>{plan.TotalCalories} calories</span>
                      <span>•</span>
                      <span>{count(plan.Meals?.length ?? 0, "meal")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <Badge variant={plan.IsActive ? "default" : "outline"}>
                      {plan.IsActive ? "Active" : "Inactive"}
                    </Badge>
                    <Link to={`/Trainer/Meal-Plans/View/${plan._id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
