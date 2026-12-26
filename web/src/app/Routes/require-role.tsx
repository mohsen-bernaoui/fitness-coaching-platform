import axios from "axios";
import type { ReactNode } from "react";
import { useQuery } from "react-query";
import { Navigate } from "react-router-dom";

/** Shows a signed-in area only to its own role. The API enforces the same rule on every request. */
export default function RequireRole({ role, children }: { role: "ADMIN" | "TRAINER" | "CLIENT"; children: ReactNode }) {
  const { data, isLoading, isError } = useQuery(
    ["me", role],
    async () => (await axios.get("/api/common/auth/me")).data,
    { retry: false, staleTime: 0 },
  );
  if (isLoading) {
    return (
      <p role="status" className="p-8 text-center text-muted-foreground">
        Loading your account
      </p>
    );
  }
  if (isError || data?.Role !== role) return <Navigate to="/Login" replace />;
  return <>{children}</>;
}
