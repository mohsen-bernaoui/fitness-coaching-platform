import { Link } from "react-router-dom";
import { Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <Dumbbell className="h-5 w-5" aria-hidden="true" />
          FitConnect
        </Link>
        <nav className="flex gap-2">
          <Button asChild variant="ghost">
            <Link to="/Login">Sign in</Link>
          </Button>
          <Button asChild>
            <Link to="/SignUp">Sign up</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
