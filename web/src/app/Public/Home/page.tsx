import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROLES = [
  {
    name: "Trainers",
    can: [
      "Take on clients who have no coach yet",
      "Write workout and meal plans and assign them",
      "Follow each client's weight, body fat, mood and adherence",
    ],
  },
  {
    name: "Clients",
    can: [
      "See the plans assigned to them",
      "Log workouts, meals and body measurements",
      "Keep goals and dietary restrictions up to date",
    ],
  },
  {
    name: "Administrators",
    can: [
      "See accounts, plans and progress across the platform",
      "Move clients between trainers",
      "Disable or delete accounts",
    ],
  },
];

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 md:py-24">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
        Coaching plans and progress, in one place
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        A trainer writes the plan, the client logs the work, and both see whether it is paying off.
        A trainer only ever sees their own clients.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to="/Login">
            Sign in <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/SignUp">Create an account</Link>
        </Button>
      </div>

      <div className="mt-16 grid gap-10 border-t pt-10 md:grid-cols-3">
        {ROLES.map((role) => (
          <section key={role.name}>
            <h2 className="text-lg font-semibold">{role.name}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {role.can.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
