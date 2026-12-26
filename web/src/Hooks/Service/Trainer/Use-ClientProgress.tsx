import axios from "axios";
import { useQuery } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "http://localhost:3000/trainer/progress";

// Custom hook to get a client's progress
export const useClientProgress = (clientId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["clientProgress", clientId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/progress/${clientId}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      // Show a toast message if an error occurs
      onError: (error) => {
        toast({
          title: "Failed to fetch client progress",
          description: error.message,
          variant: "destructive",
        });
      },
      enabled: !!clientId, // Only run this query if clientId is provided
    }
  );
};

// Custom hook to get progress analytics for a client
export const useProgressAnalytics = (clientId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["progressAnalytics", clientId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/analytics/${clientId}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      onError: (error) => {
        toast({
          title: "Failed to fetch progress analytics",
          description: error.message,
          variant: "destructive",
        });
      },
      enabled: !!clientId,
    }
  );
};
