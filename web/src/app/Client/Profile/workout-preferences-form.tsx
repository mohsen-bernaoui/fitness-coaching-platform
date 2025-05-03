import { useState, useEffect } from "react";
import { useClientProfile } from "@/Hooks/Service/Client/Use-Profile";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/Hooks/UI/use-toast";

const WORKOUT_TYPES = [
  { id: "weight-training", label: "Weight Training" },
  { id: "cardio", label: "Cardio" },
  { id: "hiit", label: "HIIT" },
  { id: "yoga", label: "Yoga" },
  { id: "pilates", label: "Pilates" },
  { id: "crossfit", label: "CrossFit" },
  { id: "calisthenics", label: "Calisthenics" },
  { id: "swimming", label: "Swimming" },
  { id: "cycling", label: "Cycling" },
  { id: "running", label: "Running" },
  { id: "boxing", label: "Boxing" },
  { id: "martial-arts", label: "Martial Arts" },
];

export default function WorkoutPreferencesForm({ profileData }) {
  const { updateWorkoutPreferences } = useClientProfile();
  const { toast } = useToast();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  // Initialize with existing preferences from profile data
  useEffect(() => {
    if (profileData?.Client?.PreferredWorkoutTypes) {
      setSelectedTypes(profileData.Client.PreferredWorkoutTypes);
    }
  }, [profileData]);

  const handleTypeChange = (typeId: string) => {
    setSelectedTypes((prev) => {
      if (prev.includes(typeId)) {
        return prev.filter((id) => id !== typeId);
      } else {
        return [...prev, typeId];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateWorkoutPreferences.mutateAsync(selectedTypes);
      toast({
        title: "Success",
        description: "Workout preferences updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update workout preferences",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workout Preferences</CardTitle>
        <CardDescription>Select your preferred workout types</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORKOUT_TYPES.map((type) => (
              <div key={type.id} className="flex items-center space-x-2">
                <Checkbox
                  id={type.id}
                  checked={selectedTypes.includes(type.id)}
                  onCheckedChange={() => handleTypeChange(type.id)}
                />
                <Label htmlFor={type.id} className="cursor-pointer">
                  {type.label}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={
              updateWorkoutPreferences.isLoading || selectedTypes.length === 0
            }
          >
            {updateWorkoutPreferences.isLoading
              ? "Saving..."
              : "Save Preferences"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
