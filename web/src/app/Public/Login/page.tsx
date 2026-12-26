import axios from "axios";
import { useState } from "react";
import { useQuery } from "react-query";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSignIn } from "@/Hooks/Service/Commen/Use-Auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signInMutation = useSignIn();
  // Empty unless the server runs with demo data.
  const { data: demo } = useQuery(["demo"], async () => (await axios.get("/api/common/auth/demo")).data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInMutation.mutate({ email, password });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1 items-center justify-center py-12 md:py-24 lg:py-32">
        <div className="mx-auto w-full max-w-md space-y-6 px-4 md:px-6">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold">
              Welcome Back to FitConnect
            </h1>
            <p className="text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>
          <div className="space-y-4">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  autoComplete="current-password"
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={signInMutation.isLoading}>
                {signInMutation.isLoading ? "Signing in" : "Sign in"}
              </Button>
            </form>
            {demo?.accounts && (
              <div className="space-y-2 rounded-lg border p-4">
                <p className="text-sm font-medium">Try a demo account</p>
                <div className="flex flex-wrap gap-2">
                  {demo.accounts.map((account: { role: string; email: string }) => (
                    <Button
                      key={account.email}
                      variant="outline"
                      size="sm"
                      disabled={signInMutation.isLoading}
                      onClick={() => signInMutation.mutate({ email: account.email, password: demo.password })}
                    >
                      {account.role}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            <div className="text-center text-sm">
              Don't have an account?{" "}
              <Link to="/SignUp" className="text-primary underline">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
