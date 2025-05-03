import type React from "react";
import { useState } from "react";
import { ClientList, type ClientWithInfo } from "./clients/client-list";
import { ClientListHeader } from "./clients/client-list-header";
import { ClientDetails } from "./clients/client-details";
import { ClientForm } from "./clients/client-form";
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

export const ClientsPage: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<ClientWithInfo | null>(
    null
  );
  const [isViewingDetails, setIsViewingDetails] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<ClientWithInfo | null>(
    null
  );

  const handleViewDetails = (client: ClientWithInfo) => {
    setSelectedClient(client);
    setIsViewingDetails(true);
  };

  const handleEditClient = (client: ClientWithInfo) => {
    setSelectedClient(client);
    setIsEditing(true);
  };

  const handleAssignTrainer = (client: ClientWithInfo) => {
    setSelectedClient(client);
    setIsAssigningTrainer(true);
  };

  const handleDeleteClient = (client: ClientWithInfo) => {
    setClientToDelete(client);
  };

  const handleFormSuccess = () => {
    setIsEditing(false);
    setIsCreating(false);
    setIsViewingDetails(false);
    setSelectedClient(null);
  };

  const handleFormCancel = () => {
    setIsEditing(false);
    setIsCreating(false);
  };

  const confirmDelete = () => {
    // In a real app, you would call a delete mutation here
    console.log("Deleting client:", clientToDelete?._id);
    setClientToDelete(null);
  };

  return (
    <div className="space-y-6">
      <ClientListHeader />

      <ClientList
        onViewDetails={handleViewDetails}
        onEditClient={handleEditClient}
        onAssignTrainer={handleAssignTrainer}
        onDeleteClient={handleDeleteClient}
      />

      {/* View Client Details Dialog */}
      {isViewingDetails && selectedClient && (
        <Dialog open={isViewingDetails} onOpenChange={setIsViewingDetails}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Client Details</DialogTitle>
            </DialogHeader>
            <ClientDetails clientId={selectedClient._id} />
          </DialogContent>
        </Dialog>
      )}

      {/* Edit Client Dialog */}
      {isEditing && selectedClient && (
        <Dialog open={isEditing} onOpenChange={setIsEditing}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Edit Client</DialogTitle>
            </DialogHeader>
            <ClientForm
              clientId={selectedClient._id}
              initialData={selectedClient}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!clientToDelete}
        onOpenChange={() => setClientToDelete(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the client{" "}
              <span className="font-medium">
                {clientToDelete?.info?.FirstName}{" "}
                {clientToDelete?.info?.LastName}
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
