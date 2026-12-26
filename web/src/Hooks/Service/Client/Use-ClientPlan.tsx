import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/client/plans";

// Get Workout Plans Hook
export const useGetWorkoutPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "clientWorkoutPlans",
    async () => {
      const response = await axios.get(`${BASE_URL}/workout`, {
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

// Get Workout Plan Details Hook
export const useGetWorkoutPlanDetails = (planId) => {
  const { toast } = useToast();

  return useQuery(
    ["workoutPlanDetails", planId],
    async () => {
      const response = await axios.get(`${BASE_URL}/workout/${planId}`, {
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

// Get Meal Plans Hook
export const useGetMealPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "clientMealPlans",
    async () => {
      const response = await axios.get(`${BASE_URL}/meal`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch meal plans",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Get Meal Plan Details Hook
export const useGetMealPlanDetails = (planId) => {
  const { toast } = useToast();

  return useQuery(
    ["mealPlanDetails", planId],
    async () => {
      const response = await axios.get(`${BASE_URL}/meal/${planId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!planId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch meal plan details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Combined hook
export const useClientPlans = () => {
  return {
    getWorkoutPlans: useGetWorkoutPlans(),
    getMealPlans: useGetMealPlans(),
  };
};
