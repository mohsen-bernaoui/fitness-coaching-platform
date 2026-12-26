import axios from "axios";
import { useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";
import { useNavigate } from "react-router-dom";

const URL = "http://localhost:3000/commen/validation";

export const useRefreshAccess = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();
  return useMutation(
    async (AccessToken) => {
      const response = await axios.post(`${URL}/refreshAccess`, {
        AccessToken,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        queryClient.setQueryData("user", data);
        const AccessToken = data.AccessToken;
        localStorage.setItem("AccessToken", AccessToken);
        const Role = data.Role;
        if (Role === "Admin") {
          navigate("/Admin");
        } else if (Role === "Client") {
          navigate("/Client");
        } else if (Role === "Trainer") {
          navigate("/Trainer");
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
          description: "Invalid email or password.",
          variant: "destructive",
        });
      },
    }
  );
};
