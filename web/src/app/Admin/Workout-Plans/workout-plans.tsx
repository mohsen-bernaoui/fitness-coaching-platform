import type React from "react";
import { useState } from "react";
import {
  WorkoutPlanList,
  type WorkoutPlanData,
} from "./workout-plans/workout-plan-list";
import { WorkoutPlanListHeader } from "./workout-plans/workout-plan-list-header";
import { WorkoutPlanDetails } from "./workout-plans/workout-plan-details";
import { WorkoutPlanForm } from "./workout-plans/workout-plan-form";
import { WorkoutPlanAssignDialog } from "./workout-plans/workout-plan-assign-dialog";
import { useDeleteWorkoutPlan } from "@/Hooks/Service/Admin/useAdminWorkoutPlans";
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

export const WorkoutPlansPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlanData | null>(
    null
  );
  const [isViewingDetails, setIsViewingDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<WorkoutPlanData | null>(
    null
  );

  const deleteWorkoutPlan = useDeleteWorkoutPlan();

  const handleViewDetails = (plan: WorkoutPlanData) => {
    setSelectedPlan(plan);
    setIsViewingDetails(true);
  };

  const handleEditPlan = (plan: WorkoutPlanData) => {
    setSelectedPlan(plan);
    setIsEditing(true);
  };

  const handleAssignPlan = (plan: WorkoutPlanData) => {
    setSelectedPlan(plan);
    setIsAssigning(true);
  };

  const handleDeletePlan = (plan: WorkoutPlanData) => {
    setPlanToDelete(plan);
  };

  const handleAddWorkoutPlan = () => {
    setIsCreating(true);
  };

  const handleFormSuccess = () => {
    setIsEditing(false);
    setIsCreating(false);
    setIsViewingDetails(false);
    setIsAssigning(false);
    setSelectedPlan(null);
  };

  const handleFormCancel = () => {
    setIsEditing(false);
    setIsCreating(false);
    setIsAssigning(false);
  };

  const confirmDelete = () => {
    if (planToDelete) {
      deleteWorkoutPlan.mutate(planToDelete._id, {
        onSuccess: () => {
          setPlanToDelete(null);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <WorkoutPlanListHeader onAddWorkoutPlan={handleAddWorkoutPlan} />

      <WorkoutPlanList
        onViewDetails={handleViewDetails}
        onEditPlan={handleEditPlan}
        onAssignPlan={handleAssignPlan}
        onDeletePlan={handleDeletePlan}
      />

      {/* View Workout Plan Details Dialog */}
      {isViewingDetails && selectedPlan && (
        <Dialog open={isViewingDetails} onOpenChange={setIsViewingDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Workout Plan Details</DialogTitle>
            </DialogHeader>
            <WorkoutPlanDetails planId={selectedPlan._id} />
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Workout Plan Dialog */}
      {isEditing && selectedPlan && (
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Edit Workout Plan</DialogTitle>
            </DialogHeader>
            <WorkoutPlanForm
              planId={selectedPlan._id}
              initialData={selectedPlan}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Create Workout Plan Dialog */}
      {isCreating && (
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Create New Workout Plan</DialogTitle>
            </DialogHeader>
            <WorkoutPlanForm
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Assign Workout Plan Dialog */}
      {isAssigning && selectedPlan && (
        <WorkoutPlanAssignDialog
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
              This will permanently delete the workout plan{" "}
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
