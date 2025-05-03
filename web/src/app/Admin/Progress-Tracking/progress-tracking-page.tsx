import type React from "react";
import { useState } from "react";
import {
  ProgressTrackingList,
  type ProgressTrackingData,
} from "./progress-tracking/progress-tracking-list";
import { ProgressTrackingListHeader } from "./progress-tracking/progress-tracking-list-header";
import { ProgressTrackingDetails } from "./progress-tracking/progress-tracking-details";
import { ProgressTrackingForm } from "./progress-tracking/progress-tracking-form";
import { useDeleteProgressTracking } from "@/Hooks/Service/Admin/useAdminProgressTracking";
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

export const ProgressTrackingPage: React.FC = () => {
  const [selectedTracking, setSelectedTracking] =
    useState<ProgressTrackingData | null>(null);
  const [isViewingDetails, setIsViewingDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [trackingToDelete, setTrackingToDelete] =
    useState<ProgressTrackingData | null>(null);

  const deleteProgressTracking = useDeleteProgressTracking();

  const handleViewDetails = (tracking: ProgressTrackingData) => {
    setSelectedTracking(tracking);
    setIsViewingDetails(true);
  };

  const handleEditTracking = (tracking: ProgressTrackingData) => {
    setSelectedTracking(tracking);
    setIsEditing(true);
  };

  const handleDeleteTracking = (tracking: ProgressTrackingData) => {
    setTrackingToDelete(tracking);
  };

  const handleFormSuccess = () => {
    setIsEditing(false);
    setIsViewingDetails(false);
    setSelectedTracking(null);
  };

  const handleFormCancel = () => {
    setIsEditing(false);
  };

  const confirmDelete = () => {
    if (trackingToDelete) {
      deleteProgressTracking.mutate(trackingToDelete._id, {
        onSuccess: () => {
          setTrackingToDelete(null);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <ProgressTrackingListHeader />

      <ProgressTrackingList
        onViewDetails={handleViewDetails}
        onEditTracking={handleEditTracking}
        onDeleteTracking={handleDeleteTracking}
      />

      {/* View Progress Tracking Details Dialog */}
      {isViewingDetails && selectedTracking && (
        <Dialog open={isViewingDetails} onOpenChange={setIsViewingDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Progress Tracking Details</DialogTitle>
            </DialogHeader>
            <ProgressTrackingDetails trackingId={selectedTracking._id} />
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Progress Tracking Dialog */}
      {isEditing && selectedTracking && (
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Edit Progress Tracking</DialogTitle>
            </DialogHeader>
            <ProgressTrackingForm
              trackingId={selectedTracking._id}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!trackingToDelete}
        onOpenChange={() => setTrackingToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this progress tracking entry and all
              associated data. This action cannot be undone.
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
