import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/trainer/meal-plans";

// Create meal plan
export const useCreateMealPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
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
      onError: (error: any) => {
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
    async ({ mealPlanId, updateData }: any) => {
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
      onError: (error: any) => {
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

// Assign meal plan to clients
export const useAssignMealPlanToClients = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      mealPlanId,
      clientIds,
    }: {
      mealPlanId: string;
      clientIds: string[];
    }) => {
      const response = await axios.post(
        `${BASE_URL}/meal-plans/assign`,
        { mealPlanId, clientIds },
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("mealPlans");
        queryClient.invalidateQueries("clientMealPlans");
        toast({
          title: "Meal plan assigned successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to assign meal plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Remove meal plan from clients
export const useRemoveMealPlanFromClients = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      mealPlanId,
      clientIds,
    }: {
      mealPlanId: string;
      clientIds: string[];
    }) => {
      const response = await axios.delete(`${BASE_URL}/meal-plans/client`, {
        data: { mealPlanId, clientIds },
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("mealPlans");
        queryClient.invalidateQueries("clientMealPlans");
        toast({
          title: "Meal plan removed successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to remove meal plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Get meal plans for a specific client
export const useGetClientMealPlans = (clientId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["clientMealPlans", clientId],
    async () => {
      const response = await axios.get(`${BASE_URL}/meal-plans/${clientId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!clientId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch client meal plans",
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
    assignMealPlan: useAssignMealPlanToClients(),
    removeMealPlan: useRemoveMealPlanFromClients(),
    getClientMealPlans: (clientId: string) => useGetClientMealPlans(clientId),
  };
};
