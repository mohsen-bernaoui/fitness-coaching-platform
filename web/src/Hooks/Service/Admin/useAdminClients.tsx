import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/admin/clients";

export const useGetAllClients = () => {
  const { toast } = useToast();

  return useQuery(
    "allClients",
    async () => {
      const response = await axios.get(`${BASE_URL}`, {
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

export const useGetClientById = (clientId) => {
  const { toast } = useToast();

  return useQuery(
    ["clientDetails", clientId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${clientId}`, {
        withCredentials: true,
      });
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

export const useUpdateClient = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ clientId, data }: any) =>
      axios.put(`${BASE_URL}/${clientId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        queryClient.invalidateQueries("clientDetails");
        toast({
          title: "Client updated successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update client",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useAssignTrainer = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ clientId, trainerId }: any) =>
      axios.post(`${BASE_URL}/${clientId}/${trainerId}`, null, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        queryClient.invalidateQueries("clientDetails");
        toast({
          title: "Trainer assigned successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to assign trainer",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUnassignTrainer = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (clientId: any) =>
      axios.delete(`${BASE_URL}/${clientId}/trainer`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        queryClient.invalidateQueries("clientDetails");
        toast({
          title: "Trainer unassigned successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to unassign trainer",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

/** Removes the account behind a client, with their plan assignments and progress. */
export const useDeleteClient = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation((userId: string) => axios.delete(`/api/admin/users/${userId}`), {
    onSuccess: () => {
      queryClient.invalidateQueries("allClients");
      queryClient.invalidateQueries("clientDetails");
      toast({ title: "Client deleted" });
    },
    onError: (error: any) => {
      toast({ title: "Could not delete the client", description: error.response?.data?.message, variant: "destructive" });
    },
  });
};
