import type React from "react";
import { useState } from "react";
import { TrainerList, type TrainerWithInfo } from "./trainers/trainer-list";
import { TrainerListHeader } from "./trainers/trainer-list-header";
import { TrainerDetails } from "./trainers/trainer-details";
import { TrainerForm } from "./trainers/trainer-form";
import { useDeleteTrainer } from "@/Hooks/Service/Admin/useAdminTrainers";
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

export const TrainersPage: React.FC = () => {
  const [selectedTrainer, setSelectedTrainer] =
    useState<TrainerWithInfo | null>(null);
  const [isViewingDetails, setIsViewingDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [trainerToDelete, setTrainerToDelete] =
    useState<TrainerWithInfo | null>(null);

  const deleteTrainer = useDeleteTrainer();

  const handleViewDetails = (trainer: TrainerWithInfo) => {
    setSelectedTrainer(trainer);
    setIsViewingDetails(true);
  };

  const handleEditTrainer = (trainer: TrainerWithInfo) => {
    setSelectedTrainer(trainer);
    setIsEditing(true);
  };

  const handleDeleteTrainer = (trainer: TrainerWithInfo) => {
    setTrainerToDelete(trainer);
  };

  const handleFormSuccess = () => {
    setIsEditing(false);
    setIsViewingDetails(false);
    setSelectedTrainer(null);
  };

  const handleFormCancel = () => {
    setIsEditing(false);
  };

  const confirmDelete = () => {
    if (trainerToDelete) {
      deleteTrainer.mutate(trainerToDelete._id, {
        onSuccess: () => {
          setTrainerToDelete(null);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <TrainerListHeader />

      <TrainerList
        onViewDetails={handleViewDetails}
        onEditTrainer={handleEditTrainer}
        onDeleteTrainer={handleDeleteTrainer}
      />

      {/* View Trainer Details Dialog */}
      {isViewingDetails && selectedTrainer && (
        <Dialog open={isViewingDetails} onOpenChange={setIsViewingDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Trainer Details</DialogTitle>
            </DialogHeader>
            <TrainerDetails trainerId={selectedTrainer._id} />
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Trainer Dialog */}
      {isEditing && selectedTrainer && (
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Edit Trainer</DialogTitle>
            </DialogHeader>
            <TrainerForm
              trainerId={selectedTrainer._id}
              initialData={selectedTrainer}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!trainerToDelete}
        onOpenChange={() => setTrainerToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the trainer{" "}
              <span className="font-medium">
                {trainerToDelete?.info?.FirstName}{" "}
                {trainerToDelete?.info?.LastName}
              </span>{" "}
              and all associated data. This action cannot be undone.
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
