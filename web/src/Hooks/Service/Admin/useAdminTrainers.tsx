import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/admin/trainers";

export const useGetAllTrainers = () => {
  const { toast } = useToast();

  return useQuery(
    "allTrainers",
    async () => {
      const response = await axios.get(BASE_URL, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch trainers",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetTrainerById = (trainerId) => {
  const { toast } = useToast();

  return useQuery(
    ["trainerDetails", trainerId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${trainerId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!trainerId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch trainer details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateTrainer = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ trainerId, data }: any) =>
      axios.put(`${BASE_URL}/${trainerId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allTrainers");
        toast({
          title: "Trainer updated successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update trainer",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteTrainer = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (trainerId: any) =>
      axios.delete(`${BASE_URL}/${trainerId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allTrainers");
        toast({
          title: "Trainer deleted successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to delete trainer",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
