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

const GOALS = [
  { id: "weight-loss", label: "Weight Loss" },
  { id: "muscle-gain", label: "Muscle Gain" },
  { id: "strength", label: "Strength Improvement" },
  { id: "endurance", label: "Endurance Building" },
  { id: "flexibility", label: "Flexibility" },
  { id: "toning", label: "Body Toning" },
  { id: "health", label: "General Health" },
  { id: "athletic", label: "Athletic Performance" },
  { id: "rehabilitation", label: "Rehabilitation" },
  { id: "stress-reduction", label: "Stress Reduction" },
];

export default function FitnessGoalsForm({ profileData }) {
  const { setFitnessGoals } = useClientProfile();
  const { toast } = useToast();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // Initialize with existing goals from profile data
  useEffect(() => {
    if (profileData?.Client?.FitnessGoals) {
      setSelectedGoals(profileData.Client.FitnessGoals);
    }
  }, [profileData]);

  const handleGoalChange = (goalId: string) => {
    setSelectedGoals((prev) => {
      if (prev.includes(goalId)) {
        return prev.filter((id) => id !== goalId);
      } else {
        return [...prev, goalId];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await setFitnessGoals.mutateAsync(selectedGoals);
      toast({
        title: "Success",
        description: "Fitness goals updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update fitness goals",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fitness Goals</CardTitle>
        <CardDescription>
          Select your fitness goals to help customize your training
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GOALS.map((goal) => (
              <div key={goal.id} className="flex items-center space-x-2">
                <Checkbox
                  id={goal.id}
                  checked={selectedGoals.includes(goal.id)}
                  onCheckedChange={() => handleGoalChange(goal.id)}
                />
                <Label htmlFor={goal.id} className="cursor-pointer">
                  {goal.label}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={setFitnessGoals.isLoading || selectedGoals.length === 0}
          >
            {setFitnessGoals.isLoading ? "Saving..." : "Save Goals"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
