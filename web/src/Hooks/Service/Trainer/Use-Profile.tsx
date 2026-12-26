import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";
import { useNavigate } from "react-router-dom";

const BASE_URL = "/api/trainer/profile";

// Get Trainer Profile Hook
export const useGetProfile = () => {
  const { toast } = useToast();

  return useQuery(
    "trainerProfile",
    async () => {
      const response = await axios.get(`${BASE_URL}/profile`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Profile Fetch Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

// Update Professional Information Hook
export const useUpdateProfileInformation = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const response = await axios.put(`${BASE_URL}/professional`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("trainerProfile");
        toast({
          title: "Success",
          description: "Professional information updated successfully",
          variant: "default",
        });
        navigate("/Trainer/Profile");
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

// Update Social Media Links Hook
export const useUpdateSocialMedia = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const response = await axios.put(`${BASE_URL}/social-media`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries("trainerProfile");
        toast({
          title: "Success",
          description: "Social media links updated successfully",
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

// Combined hook for backward compatibility
export const useTrainerProfile = () => {
  return {
    fetchProfile: useGetProfile(),
    updateProfessionalInfo: useUpdateProfileInformation(),
    updateSocialMedia: useUpdateSocialMedia(),
  };
};
