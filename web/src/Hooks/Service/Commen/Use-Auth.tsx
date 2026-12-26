import axios from "axios";
import { useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";
import { useNavigate } from "react-router-dom";
import UserInformation from "../../../Types/User/UserInformation";

const URL = "/api/common/auth";

export const useSignIn = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation(
    async (data: { email: string; password: string }) => {
      const response = await axios.post(`${URL}/signIn`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        queryClient.clear();
        const Role = data.Role;
        if (Role === "ADMIN") {
          navigate("/Admin/Dashboard");
        } else if (Role === "CLIENT") {
          navigate("/Client/Workout-Plans");
        } else if (Role === "TRAINER") {
          navigate("/Trainer/Profile");
        } else {
          navigate("/404");
        }
        toast({
          title: "Login Success",
          description: "You have successfully logged in.",
        });
      },
      onError: () => {
        toast({
          title: "Login Failed",
          description: "Check your email and password, then try again.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useSignUp = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation(
    async (data: {
      email: string;
      password: string;
      role: string;
      userInformation: UserInformation;
    }) => {
      const response = await axios.post(`${URL}/signUp`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        queryClient.clear();
        const Role = data.Role;
        if (Role === "ADMIN") {
          navigate("/Admin/Dashboard");
        } else if (Role === "CLIENT") {
          navigate("/Client/Workout-Plans");
        } else if (Role === "TRAINER") {
          navigate("/Trainer/Profile");
        } else {
          navigate("/404");
        }
        toast({
          title: "Registration Success",
          description: "You have successfully registered.",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Registration Failed",
          description: (axios.isAxiosError(error) && error.response?.data?.message) || "Please try again.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useSignOut = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation(
    async () => {
      const response = await axios.post(
        `${URL}/logout`,
        {},
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.clear();
        localStorage.clear();
        navigate("/");
        toast({
          title: "Logout Success",
          description: "You have successfully logged out.",
        });
      },
      onError: () => {
        toast({
          title: "Logout Failed",
          description: "An error occurred while logging out.",
          variant: "destructive",
        });
      },
    }
  );
};
