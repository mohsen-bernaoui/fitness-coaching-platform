"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useRemoveMealPlanFromClients } from "@/Hooks/Service/Trainer/Use-MealPlan";

interface RemoveMealPlanProps {
  mealPlanId: string;
  clientId: string;
  clientName: string;
  onSuccess?: () => void;
}

export function RemoveMealPlan({
  mealPlanId,
  clientId,
  clientName,
  onSuccess,
}: RemoveMealPlanProps) {
  const [open, setOpen] = useState(false);
  const removeMutation = useRemoveMealPlanFromClients();

  const handleRemove = async () => {
    await removeMutation.mutateAsync({
      mealPlanId,
      clientIds: [clientId],
    });

    setOpen(false);
    if (onSuccess) onSuccess();
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="sm">
          Remove
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove Meal Plan</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to remove this meal plan from {clientName}?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleRemove}
            disabled={removeMutation.isLoading}
          >
            {removeMutation.isLoading ? "Removing..." : "Remove"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
