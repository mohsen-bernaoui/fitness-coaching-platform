import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/trainer/workout-plans";

// Create workout plan hook
export const useCreateWorkoutPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const response = await axios.post(`${BASE_URL}/workout-plans`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("workoutPlans");
        toast({
          title: "Workout plan created successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to create workout plan",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Update workout plan hook
export const useUpdateWorkoutPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ workoutPlanId, updateData }: any) => {
      const response = await axios.put(
        `${BASE_URL}/workout-plans/${workoutPlanId}`,
        updateData,
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("workoutPlans");
        toast({
          title: "Workout plan updated successfully",
          variant: "default",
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

// Get all workout plans hook
export const useGetWorkoutPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "workoutPlans",
    async () => {
      const response = await axios.get(`${BASE_URL}/workout-plans`, {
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

// Toggle plan status hook
export const useToggleWorkoutPlanStatus = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (workoutPlanId: any) => {
      const response = await axios.patch(
        `${BASE_URL}/workout-plans/${workoutPlanId}/toggle`,
        {},
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("workoutPlans");
        toast({
          title: "Workout plan status updated",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update status",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Manage client workout plans (assign/remove)
export const useManageClientWorkoutPlan = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      workoutPlanId,
      clientIds,
      action,
    }: {
      workoutPlanId: string;
      clientIds: string[];
      action: "assign" | "remove";
    }) => {
      const response = await axios.post(
        `${BASE_URL}/workout-plans/manage`,
        { workoutPlanId, clientIds, action },
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("workoutPlans");
        queryClient.invalidateQueries("clientWorkoutPlans");
        toast({
          title: "Workout plan assignment updated",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update assignment",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Get clients with specific workout plan
export const useGetClientsWithWorkoutPlan = (workoutPlanId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["clientWorkoutPlans", workoutPlanId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/workout-plans/${workoutPlanId}/clients`,
        { withCredentials: true }
      );
      return response.data;
    },
    {
      enabled: !!workoutPlanId,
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

// Get all clients with their workout plans
export const useGetAllClientsWorkoutPlans = () => {
  const { toast } = useToast();

  return useQuery(
    "allClientWorkoutPlans",
    async () => {
      const response = await axios.get(`${BASE_URL}/clients/workout-plans`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch client workout plans",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Combined hook for convenience
export const useTrainerWorkoutPlans = () => {
  return {
    createWorkoutPlan: useCreateWorkoutPlan(),
    updateWorkoutPlan: useUpdateWorkoutPlan(),
    getWorkoutPlans: useGetWorkoutPlans(),
    toggleWorkoutPlanStatus: useToggleWorkoutPlanStatus(),
    manageClientWorkoutPlan: useManageClientWorkoutPlan(),
    getClientsWithWorkoutPlan: (workoutPlanId: string) =>
      useGetClientsWithWorkoutPlan(workoutPlanId),
    getAllClientsWorkoutPlans: useGetAllClientsWorkoutPlans(),
  };
};
