import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "http://localhost:3000/admin/clients";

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
      onError: (error) => {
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
      onError: (error) => {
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
    ({ clientId, data }) =>
      axios.put(`${BASE_URL}/${clientId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        toast({
          title: "Client updated successfully",
        });
      },
      onError: (error) => {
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
    ({ clientId, trainerId }) =>
      axios.post(`${BASE_URL}/${clientId}/${trainerId}`, null, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        toast({
          title: "Trainer assigned successfully",
        });
      },
      onError: (error) => {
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
    (clientId) =>
      axios.put(`${BASE_URL}/${clientId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allClients");
        toast({
          title: "Trainer unassigned successfully",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to unassign trainer",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
