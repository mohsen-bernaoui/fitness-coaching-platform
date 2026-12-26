import axios from "axios";
import { useQuery } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/admin/analytics";

export const useGetPlatformStats = () => {
  const { toast } = useToast();

  return useQuery(
    "platformStats",
    async () => {
      const response = await axios.get(`${BASE_URL}/platform-stats`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch platform stats",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetUserGrowth = () => {
  const { toast } = useToast();

  return useQuery(
    "userGrowth",
    async () => {
      const response = await axios.get(`${BASE_URL}/user-growth`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch user growth data",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetTrainerPerformance = () => {
  const { toast } = useToast();

  return useQuery(
    "trainerPerformance",
    async () => {
      const response = await axios.get(`${BASE_URL}/trainer-performance`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch trainer performance",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetClientProgressMetrics = () => {
  const { toast } = useToast();

  return useQuery(
    "clientProgressMetrics",
    async () => {
      const response = await axios.get(`${BASE_URL}/client-progress`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch client progress metrics",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
