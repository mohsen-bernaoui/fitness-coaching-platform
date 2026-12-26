import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";
import { useNavigate } from "react-router-dom";

const BASE_URL = "/api/client/profile";

// Update Personal Information Hook
export const useUpdatePersonalInfo = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const response = await axios.put(`${BASE_URL}/personal-info`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProfile");
        toast({
          title: "Success",
          description: "Personal information updated successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Set Fitness Goals Hook
export const useSetFitnessGoals = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (goals: any) => {
      const response = await axios.put(
        `${BASE_URL}/fitness-goals`,
        { FitnessGoals: goals },
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProfile");
        toast({
          title: "Success",
          description: "Fitness goals updated successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Update Workout Preferences Hook
export const useUpdateWorkoutPreferences = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (preferences: any) => {
      const response = await axios.put(
        `${BASE_URL}/workout-preferences`,
        { PreferredWorkoutTypes: preferences },
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProfile");
        toast({
          title: "Success",
          description: "Workout preferences updated successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Update Dietary Restrictions Hook
export const useUpdateDietaryRestrictions = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ DietaryPreferences, Restrictions }: any) => {
      const response = await axios.put(
        `${BASE_URL}/dietary-restrictions`,
        { DietaryPreferences, Restrictions },
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("clientProfile");
        toast({
          title: "Success",
          description: "Dietary restrictions updated successfully",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
// Fetch Client Profile Hook
export const useClientProfileQuery = () => {
  const { toast } = useToast();

  return useQuery(
    "clientProfile",
    async () => {
      const response = await axios.get(`${BASE_URL}/profile`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to load profile",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
// Combined hook
export const useClientProfile = () => {
  return {
    updatePersonalInfo: useUpdatePersonalInfo(),
    setFitnessGoals: useSetFitnessGoals(),
    updateWorkoutPreferences: useUpdateWorkoutPreferences(),
    updateDietaryRestrictions: useUpdateDietaryRestrictions(),
    clientProfileQuery: useClientProfileQuery(),
  };
};
