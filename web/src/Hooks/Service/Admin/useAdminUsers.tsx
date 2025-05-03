import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

const BASE_URL = "http://localhost:3000/admin/users";

export const useGetAllUsers = () => {
  const { toast } = useToast();

  return useQuery(
    "allUsers",
    async () => {
      const response = await axios.get(BASE_URL, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onError: (error) => {
        toast({
          title: "Failed to fetch users",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetUserById = (userId) => {
  const { toast } = useToast();

  return useQuery(
    ["userDetails", userId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${userId}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!userId,
      onError: (error) => {
        toast({
          title: "Failed to fetch user details",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateUser = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    ({ userId, data }) =>
      axios.put(`${BASE_URL}/${userId}`, data, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allUsers");
        toast({
          title: "User updated successfully",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to update user",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteUser = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    (userId) =>
      axios.delete(`${BASE_URL}/${userId}`, {
        withCredentials: true,
      }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("allUsers");
        toast({
          title: "User deleted successfully",
        });
      },
      onError: (error) => {
        toast({
          title: "Failed to delete user",
          description: error.message,
          variant: "destructive",
        });
      },
    }
  );
};
