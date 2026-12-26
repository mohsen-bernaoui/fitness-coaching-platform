import type React from "react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ClientTrainerAssignmentDialogProps {
  clientId: string;
  onAssign: (trainerId: string) => void;
  onCancel: () => void;
}

export const ClientTrainerAssignmentDialog: React.FC<
  ClientTrainerAssignmentDialogProps
> = ({ clientId, onAssign, onCancel }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTrainerId, setSelectedTrainerId] = useState("");
  const [trainers, setTrainers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate fetching trainers
  useEffect(() => {
    // In a real app, you would fetch trainers from your API
    setTimeout(() => {
      setTrainers([
        {
          _id: "t1",
          name: "John Doe",
          specialty: "Weight Loss",
          clients: 12,
          rating: 4.8,
        },
        {
          _id: "t2",
          name: "Jane Smith",
          specialty: "Strength Training",
          clients: 8,
          rating: 4.5,
        },
        {
          _id: "t3",
          name: "Mike Johnson",
          specialty: "Yoga",
          clients: 15,
          rating: 4.9,
        },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trainer.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssign = () => {
    if (selectedTrainerId) {
      onAssign(selectedTrainerId);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Trainer</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search trainers..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <RadioGroup
              value={selectedTrainerId}
              onValueChange={setSelectedTrainerId}
            >
              <div className="space-y-2">
                {filteredTrainers.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">
                    No trainers found.
                  </p>
                ) : (
                  filteredTrainers.map((trainer) => (
                    <div
                      key={trainer._id}
                      className="flex items-center space-x-2 rounded-md border p-4"
                      data-state={
                        selectedTrainerId === trainer._id
                          ? "checked"
                          : "unchecked"
                      }
                    >
                      <RadioGroupItem value={trainer._id} id={trainer._id} />
                      <Label
                        htmlFor={trainer._id}
                        className="flex flex-1 cursor-pointer justify-between"
                      >
                        <div>
                          <p className="font-medium">{trainer.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {trainer.specialty}
                          </p>
                        </div>
                        <div className="text-right text-sm">
                          <p>{trainer.clients} clients</p>
                          <p className="text-muted-foreground">
                            {trainer.rating} ★
                          </p>
                        </div>
                      </Label>
                    </div>
                  ))
                )}
              </div>
            </RadioGroup>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            onClick={handleAssign}
            disabled={!selectedTrainerId || isLoading}
          >
            Assign Trainer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
