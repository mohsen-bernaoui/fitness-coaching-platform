import { useState } from "react";
import { Link } from "react-router-dom";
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

interface ClientsListProps {
  readonly limit?: number;
}

export function ClientsList({ limit }: ClientsListProps) {
  const { data: clientsResponse, isLoading, error } = useGetClients();
  const [searchQuery, setSearchQuery] = useState("");

  // Safely access the clients array from the response
  const clients = clientsResponse?.Client ?? [];
  const clientInfo = clientsResponse?.ClientInformation ?? [];

  // Combine client data with their information
  const combinedClients = clients.map((client, index) => ({
    ...client,
    UserInformation: clientInfo[index] ?? {},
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

  if (isLoading) {
    return <div className="text-center py-4">Loading clients...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">Error loading clients</div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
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
                className="flex items-center justify-between"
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
                      <span>{client.FitnessGoals?.[0] ?? "No goals set"}</span>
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
                  <Button variant="ghost" size="sm" asChild>
                    <Link to={`/dashboard/clients/${client._id}`}>View</Link>
                  </Button>
                </div>
              </div>
            ))
          )}
          {limit && combinedClients.length > limit && (
            <div className="pt-2 text-center">
              <Button variant="outline" asChild>
                <Link to="/dashboard/clients">View All Clients</Link>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
