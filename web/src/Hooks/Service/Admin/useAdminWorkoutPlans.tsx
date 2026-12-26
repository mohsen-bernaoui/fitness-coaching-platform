import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/admin/workout-plans";

export const useGetAllWorkoutPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "allWorkoutPlans",
    async () => {
      const response = await axios.get(BASE_URL, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch workout plans",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetWorkoutPlanById = (planId) => {
  const { toast } = useToast();

  return useQuery(
    ["workoutPlanDetails", planId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${planId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!planId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch workout plan details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateWorkoutPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ planId, data }: any) =>
      axios.put(`${BASE_URL}/${planId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allWorkoutPlans");
        toast({
          title: "Workout plan updated successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update workout plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteWorkoutPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (planId: any) =>
      axios.delete(`${BASE_URL}/${planId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allWorkoutPlans");
        toast({
          title: "Workout plan deleted successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to delete workout plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
