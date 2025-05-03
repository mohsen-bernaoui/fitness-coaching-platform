import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "http://localhost:3000/admin/meal-plans";

export const useGetAllMealPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "allMealPlans",
    async () => {
      const response = await axios.get(BASE_URL, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error) => {
        toast({
          title: "Failed to fetch meal plans",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetMealPlanById = (planId) => {
  const { toast } = useToast();

  return useQuery(
    ["mealPlanDetails", planId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${planId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!planId,
      onError: (error) => {
        toast({
          title: "Failed to fetch meal plan details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateMealPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ planId, data }) =>
      axios.put(`${BASE_URL}/${planId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allMealPlans");
        toast({
          title: "Meal plan updated successfully",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to update meal plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteMealPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (planId) =>
      axios.delete(`${BASE_URL}/${planId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allMealPlans");
        toast({
          title: "Meal plan deleted successfully",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to delete meal plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
