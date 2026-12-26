import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/client/progress";

// Log Body Metrics Hook
export const useLogBodyMetrics = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (metrics: any) => {
      const response = await axios.post(`${BASE_URL}/body-metrics`, metrics, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProgress");
        toast({
          title: "Success",
          description: "Body metrics logged successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Log Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Log Workout Progress Hook
export const useLogWorkoutProgress = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (progress: any) => {
      const response = await axios.post(`${BASE_URL}/workout`, progress, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProgress");
        toast({
          title: "Success",
          description: "Workout progress logged successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Log Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Log Nutrition Progress Hook
export const useLogNutritionProgress = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (nutrition: any) => {
      const response = await axios.post(`${BASE_URL}/nutrition`, nutrition, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProgress");
        toast({
          title: "Success",
          description: "Nutrition progress logged successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Log Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Get Progress Data Hook
export const useGetProgressData = () => {
  const { toast } = useToast();

  return useQuery(
    "clientProgress",
    async () => {
      const response = await axios.get(`${BASE_URL}/progress`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch progress data",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Combined hook
export const useClientProgress = () => {
  return {
    logBodyMetrics: useLogBodyMetrics(),
    logWorkoutProgress: useLogWorkoutProgress(),
    logNutritionProgress: useLogNutritionProgress(),
    getProgressData: useGetProgressData(),
  };
};
