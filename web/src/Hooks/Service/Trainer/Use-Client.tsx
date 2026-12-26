import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/trainer/clients";

// Get all assigned clients hook
export const useGetClients = () => {
  const { toast } = useToast();

  return useQuery(
    "trainerClients",
    async () => {
      const response = await axios.get(`${BASE_URL}/clients`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch clients",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Get client details hook
export const useGetClientDetails = (clientId) => {
  const { toast } = useToast();

  return useQuery(
    ["clientDetails", clientId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/clients/${clientId}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      enabled: !!clientId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch client details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Add client to trainer's list hook
export const useAddClient = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (clientId: any) => {
      const response = await axios.post(
        `${BASE_URL}/clients`,
        { clientId },
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("trainerClients");
        toast({
          title: "Client added successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to add client",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Remove client from trainer's list hook
export const useRemoveClient = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (clientId: any) => {
      const response = await axios.delete(
        `${BASE_URL}/clients/${clientId}`,
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("trainerClients");
        queryClient.removeQueries(["clientDetails"]);
        toast({
          title: "Client removed successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to remove client",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
export const useGetUnassignedClients = () => {
  const { toast } = useToast();

  return useQuery(
    "unassignedClients",
    async () => {
      const response = await axios.get(`${BASE_URL}/unassigned`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch unassigned clients",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Assign multiple clients to trainer hook
export const useAssignClientsToTrainer = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (clientIds: string[]) => {
      const response = await axios.post(
        `${BASE_URL}/assign`,
        { clientIds },
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        // Invalidate both assigned and unassigned clients queries
        queryClient.invalidateQueries("trainerClients");
        queryClient.invalidateQueries("unassignedClients");
        toast({
          title: "Clients assigned successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to assign clients",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Combined hook for backward compatibility
export const useTrainerClients = () => {
  return {
    fetchClients: useGetClients(),
    fetchClientDetails: (clientId) => useGetClientDetails(clientId),
    addClient: useAddClient(),
    removeClient: useRemoveClient(),
    assignClients: useAssignClientsToTrainer(),
    fetchUnassignedClients: useGetUnassignedClients(),
  };
};
