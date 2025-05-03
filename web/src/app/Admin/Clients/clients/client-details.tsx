import type React from "react";
import { useGetClientById } from "@/Hooks/Service/Admin/useAdminClients";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClientProfileTab } from "./client-profile-tab";
import { ClientGoalsTab } from "./client-goals-tab";
import { ClientTrainingTab } from "./client-training-tab";

interface ClientDetailsProps {
  clientId: string;
}

export const ClientDetails: React.FC<ClientDetailsProps> = ({ clientId }) => {
  const { data, isLoading } = useGetClientById(clientId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!data || !data.Client || !data.ClientInformation) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Client Not Found</CardTitle>
          <CardDescription>
            The requested client information could not be found.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const { Client, ClientInformation } = data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {ClientInformation.FirstName} {ClientInformation.LastName}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="outline" className="capitalize">
            {ClientInformation.FitnessLevel ?? "No fitness level set"}
          </Badge>
          <Badge variant={Client.Trainer ? "default" : "outline"}>
            {Client.Trainer ? "Has Trainer" : "No Trainer"}
          </Badge>
          <Badge variant={Client.lastActive ? "default" : "secondary"}>
            {Client.lastActive ? "Active" : "Inactive"}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="goals">Goals & Preferences</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ClientProfileTab client={Client} clientInfo={ClientInformation} />
        </TabsContent>
        <TabsContent value="goals">
          <ClientGoalsTab client={Client} />
        </TabsContent>
        <TabsContent value="training">
          <ClientTrainingTab clientId={Client._id} />
        </TabsContent>
      </Tabs>
    </div>
  );
};
