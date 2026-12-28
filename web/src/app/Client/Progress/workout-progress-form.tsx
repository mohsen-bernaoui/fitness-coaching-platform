

import { useState, useEffect } from "react";
import { useClientProgress } from "@/Hooks/Service/Client/Use-ClientProgress";
import {
  useGetWorkoutPlans,
  useGetWorkoutPlanDetails,
} from "@/Hooks/Service/Client/Use-ClientPlan";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function WorkoutProgressForm() {
  const { logWorkoutProgress } = useClientProgress();
  const { data: workoutPlans } = useGetWorkoutPlans();
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const { data: planDetails } = useGetWorkoutPlanDetails(selectedPlanId);

  const [formData, setFormData] = useState({
    WorkoutPlanId: "",
    ExerciseId: "",
    SetsCompleted: "",
    RepsCompleted: "",
    WeightUsed: "",
    Notes: "",
  });

  useEffect(() => {
    if (selectedPlanId) {
      setFormData((prev) => ({
        ...prev,
        WorkoutPlanId: selectedPlanId,
        ExerciseId: "",
      }));
      setSelectedExerciseId("");
    }
  }, [selectedPlanId]);

  useEffect(() => {
    if (selectedExerciseId) {
      setFormData((prev) => ({
        ...prev,
        ExerciseId: selectedExerciseId,
      }));
    }
  }, [selectedExerciseId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [tried, setTried] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPlanId || !selectedExerciseId) return setTried(true);
    setTried(false);

    // Convert string values to numbers
    const formattedData = {
      ...formData,
      SetsCompleted: Number.parseInt(formData.SetsCompleted) || 0,
      RepsCompleted: Number.parseInt(formData.RepsCompleted) || 0,
      WeightUsed: Number.parseFloat(formData.WeightUsed) || 0,
    };

    logWorkoutProgress.mutate(formattedData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Workout Progress</CardTitle>
        <CardDescription>Record your completed exercises</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="workoutPlan">Workout Plan</Label>
            <Select value={selectedPlanId} onValueChange={setSelectedPlanId}>
              <SelectTrigger id="workoutPlan">
                <SelectValue placeholder="Select a workout plan" />
              </SelectTrigger>
              <SelectContent>
                {workoutPlans?.WorkoutPlans?.map((plan) => (
                  <SelectItem key={plan._id} value={plan._id}>
                    {plan.Title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="exercise">Exercise</Label>
            <Select
              value={selectedExerciseId}
              onValueChange={setSelectedExerciseId}
              disabled={!selectedPlanId || !planDetails}
            >
              <SelectTrigger id="exercise">
                <SelectValue placeholder="Select an exercise" />
              </SelectTrigger>
              <SelectContent>
                {planDetails?.WorkoutPlan?.Exercises?.map((exercise, index) => (
                  <SelectItem key={exercise._id} value={exercise._id}>
                    {exercise.Name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sets">Sets Completed</Label>
              <Input
                id="sets"
                name="SetsCompleted"
                type="number"
                placeholder="Sets"
                value={formData.SetsCompleted}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reps">Reps Completed</Label>
              <Input
                id="reps"
                name="RepsCompleted"
                type="number"
                placeholder="Reps"
                value={formData.RepsCompleted}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight Used (kg)</Label>
              <Input
                id="weight"
                name="WeightUsed"
                type="number"
                step="0.5"
                placeholder="Weight"
                value={formData.WeightUsed}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              name="Notes"
              placeholder="Add any notes about your workout"
              value={formData.Notes}
              onChange={handleChange}
            />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-2">
          {tried && (!selectedPlanId || !selectedExerciseId) && (
            <p role="alert" className="text-sm text-destructive">
              Choose a workout plan and an exercise first.
            </p>
          )}
          <Button
            type="submit"
            className="w-full"
            disabled={logWorkoutProgress.isLoading}
          >
            {logWorkoutProgress.isLoading ? "Saving..." : "Log Workout"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
