import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "/api/admin/progress";

export const useGetAllProgressTrackings = () => {
  const { toast } = useToast();

  return useQuery(
    "allProgressTrackings",
    async () => {
      const response = await axios.get(`${BASE_URL}/progress-tracking`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Failed to fetch progress trackings",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetProgressTrackingById = (trackingId) => {
  const { toast } = useToast();

  return useQuery(
    ["progressTrackingDetails", trackingId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/progress-tracking/${trackingId}`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    {
      enabled: !!trackingId,
      onError: (error: any) => {
        toast({
          title: "Failed to fetch progress tracking details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateProgressTracking = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ trackingId, data }: any) =>
      axios.put(`${BASE_URL}/progress-tracking/${trackingId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allProgressTrackings");
        toast({
          title: "Progress tracking updated successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to update progress tracking",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteProgressTracking = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (trackingId: any) =>
      axios.delete(`${BASE_URL}/progress-tracking/${trackingId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allProgressTrackings");
        toast({
          title: "Progress tracking deleted successfully",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Failed to delete progress tracking",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
