import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "http://localhost:3000/trainer/meal-plans";

// Create meal plan
export const useCreateMealPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data) => {
      const response = await axios.post(`${BASE_URL}/meal-plans`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("mealPlans");
        toast({
          title: "Meal plan created successfully",
          variant: "default",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to create meal plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Update meal plan
export const useUpdateMealPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ mealPlanId, updateData }) => {
      const response = await axios.put(
        `${BASE_URL}/${mealPlanId}`,
        updateData,
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("mealPlans");
        toast({
          title: "Meal plan updated successfully",
          variant: "default",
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

// Get all meal plans
export const useGetMealPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "mealPlans",
    async () => {
      const response = await axios.get(`${BASE_URL}/meal-plans`, {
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

// Combined hook for convenience
export const useTrainerMealPlans = () => {
  return {
    createMealPlan: useCreateMealPlan(),
    updateMealPlan: useUpdateMealPlan(),
    getMealPlans: useGetMealPlans(),
  };
};
