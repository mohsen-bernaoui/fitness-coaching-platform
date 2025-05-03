import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useAssignMealPlanToClients } from "@/Hooks/Service/Trainer/Use-MealPlan";

interface AssignMealPlanProps {
  mealPlanId: string;
  clients: Array<{
    _id: string;
    UserInfo?: {
      FirstName: string;
      LastName: string;
    };
  }>;
  onSuccess?: (clientIds: string[]) => void;
}

export function AssignMealPlan({
  mealPlanId,
  clients,
  onSuccess,
}: AssignMealPlanProps) {
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const assignMutation = useAssignMealPlanToClients();

  const handleToggleClient = (clientId: string) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleAssign = async () => {
    if (selectedClients.length === 0) return;

    try {
      await assignMutation.mutateAsync({
        mealPlanId,
        clientIds: selectedClients,
      });

      if (onSuccess) {
        onSuccess(selectedClients);
      }
      setSelectedClients([]);
      setOpen(false);
    } catch (error) {
      console.error("Failed to assign meal plan:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">Assign to Clients</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Meal Plan to Clients</DialogTitle>
        </DialogHeader>
        <div className="max-h-[300px] overflow-y-auto py-4">
          {clients.length === 0 ? (
            <p className="text-center text-muted-foreground">
              No clients available
            </p>
          ) : (
            <div className="space-y-2">
              {clients.map((client) => (
                <div key={client._id} className="flex items-center space-x-2">
                  <Checkbox
                    id={client._id}
                    checked={selectedClients.includes(client._id)}
                    onCheckedChange={() => handleToggleClient(client._id)}
                  />
                  <label
                    htmlFor={client._id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {client.UserInfo?.FirstName} {client.UserInfo?.LastName}
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleAssign}
            disabled={selectedClients.length === 0 || assignMutation.isLoading}
          >
            {assignMutation.isLoading ? "Assigning..." : "Assign"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
