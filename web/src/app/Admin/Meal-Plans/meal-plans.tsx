import type React from "react";
import { useState } from "react";
import { MealPlanList, type MealPlanData } from "./meal-plans/meal-plan-list";
import { MealPlanListHeader } from "./meal-plans/meal-plan-list-header";
import { MealPlanDetails } from "./meal-plans/meal-plan-details";
import { MealPlanForm } from "./meal-plans/meal-plan-form";
import { MealPlanAssignDialog } from "./meal-plans/meal-plan-assign-dialog";
import { useDeleteMealPlan } from "@/Hooks/Service/Admin/useAdminMealPlans";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const MealPlansPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<MealPlanData | null>(null);
  const [isViewingDetails, setIsViewingDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<MealPlanData | null>(null);

  const deleteMealPlan = useDeleteMealPlan();

  const handleViewDetails = (plan: MealPlanData) => {
    setSelectedPlan(plan);
    setIsViewingDetails(true);
  };

  const handleEditPlan = (plan: MealPlanData) => {
    setSelectedPlan(plan);
    setIsEditing(true);
  };

  const handleAssignPlan = (plan: MealPlanData) => {
    setSelectedPlan(plan);
    setIsAssigning(true);
  };

  const handleDeletePlan = (plan: MealPlanData) => {
    setPlanToDelete(plan);
  };

  const handleFormSuccess = () => {
    setIsEditing(false);
    setIsViewingDetails(false);
    setIsAssigning(false);
    setSelectedPlan(null);
  };

  const handleFormCancel = () => {
    setIsEditing(false);
    setIsAssigning(false);
  };

  const confirmDelete = () => {
    if (planToDelete) {
      deleteMealPlan.mutate(planToDelete._id, {
        onSuccess: () => {
          setPlanToDelete(null);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <MealPlanListHeader />

      <MealPlanList
        onViewDetails={handleViewDetails}
        onEditPlan={handleEditPlan}
        onAssignPlan={handleAssignPlan}
        onDeletePlan={handleDeletePlan}
      />

      {/* View Meal Plan Details Dialog */}
      {isViewingDetails && selectedPlan && (
        <Dialog open={isViewingDetails} onOpenChange={setIsViewingDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Meal Plan Details</DialogTitle>
            </DialogHeader>
            <MealPlanDetails planId={selectedPlan._id} />
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Meal Plan Dialog */}
      {isEditing && selectedPlan && (
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Edit Meal Plan</DialogTitle>
            </DialogHeader>
            <MealPlanForm
              planId={selectedPlan._id}
              initialData={selectedPlan}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Assign Meal Plan Dialog */}
      {isAssigning && selectedPlan && (
        <MealPlanAssignDialog
          plan={selectedPlan}
          onSuccess={handleFormSuccess}
          onCancel={handleFormCancel}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!planToDelete}
        onOpenChange={() => setPlanToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the meal plan{" "}
              <span className="font-medium">{planToDelete?.Title}</span> and
              remove it from all assigned clients. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
