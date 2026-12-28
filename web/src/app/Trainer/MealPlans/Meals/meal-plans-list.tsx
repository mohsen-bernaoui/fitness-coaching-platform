import { count } from "@/lib/utils";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetMealPlans } from "@/Hooks/Service/Trainer/Use-MealPlan";
import { MealPlanClientManagement } from "./meal-plan-client-management";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface MealPlansListProps {
  limit?: number;
}

export function MealPlansList({ limit }: MealPlansListProps) {
  const { data: mealPlansResponse, isLoading, error } = useGetMealPlans();
  const [searchQuery, setSearchQuery] = useState("");
  const [openDialogId, setOpenDialogId] = useState<string | null>(null);

  // Safely access the meal plans array from the response
  const mealPlans = mealPlansResponse?.MealPlan ?? [];

  // Filter meal plans based on search query
  const filteredPlans = mealPlans.filter((plan) =>
    plan.Title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Limit the number of plans shown if limit is provided
  const displayedPlans = limit ? filteredPlans.slice(0, limit) : filteredPlans;

  if (isLoading) {
    return <div className="text-center py-4">Loading meal plans...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">
        Error loading meal plans
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Meal Plans</CardTitle>
            <CardDescription>
              {limit ? "Your recent meal plans" : "Manage your meal plans"}
            </CardDescription>
          </div>
          {!limit && (
            <div className="relative">
              <input
                type="text"
                placeholder="Search plans..."
                className="w-full rounded-md border border-input px-3 py-2 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayedPlans.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No meal plans found
            </div>
          ) : (
            <div className="grid gap-4">
              {displayedPlans.map((plan) => (
                <div
                  key={plan._id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-medium">{plan.Title}</h2>
                      {plan.IsPublic && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 hover:bg-blue-50"
                        >
                          Public
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {plan.Description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{plan.DurationDays} days</span>
                      <span>•</span>
                      <span>{plan.TotalCalories} calories</span>
                      <span>•</span>
                      <span>{count(plan.Meals?.length ?? 0, "meal")}</span>
                      <span>•</span>
                      <span>{count(plan.AssignedTo?.length ?? 0, "client")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/Trainer/Meal-Plans/Edit/${plan._id}`}>
                        Edit
                      </Link>
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/Trainer/Meal-Plans/View/${plan._id}`}>
                        View
                      </Link>
                    </Button>
                    <Dialog
                      open={openDialogId === plan._id}
                      onOpenChange={(isOpen) =>
                        setOpenDialogId(isOpen ? plan._id : null)
                      }
                    >
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          Manage Clients
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[625px]">
                        <MealPlanClientManagement mealPlanId={plan._id} />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>
          )}
          {limit && mealPlans.length > limit && (
            <div className="pt-2 text-center">
              <Button variant="outline" asChild>
                <Link to="/Trainer/Meal-Plans">View All Plans</Link>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
