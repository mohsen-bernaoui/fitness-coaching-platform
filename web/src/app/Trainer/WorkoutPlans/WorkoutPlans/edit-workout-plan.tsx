import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetWorkoutPlans,
  useUpdateWorkoutPlan,
} from "@/Hooks/Service/Trainer/Use-WorkoutPlans";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";

export function EditWorkoutPlan() {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { data: workoutPlansResponse } = useGetWorkoutPlans();
  const { mutate: updateWorkoutPlan, isLoading } = useUpdateWorkoutPlan();

  const [formData, setFormData] = useState({
    Title: "",
    Description: "",
    DurationWeeks: 4,
    Difficulty: "beginner",
    IsPublic: false,
    Exercises: [
      {
        Name: "",
        Description: "",
        Sets: 3,
        Reps: 10,
        Duration: 0,
        RestPeriod: 60,
        VideoUrl: "",
        ImageUrl: "",
        MuscleGroups: [],
      },
    ],
  });

  // Find the workout plan to edit
  useEffect(() => {
    if (workoutPlansResponse?.WorkoutPlan) {
      const plan = workoutPlansResponse.WorkoutPlan.find(
        (p) => p._id === planId
      );
      if (plan) {
        setFormData({
          Title: plan.Title,
          Description: plan.Description ?? "",
          DurationWeeks: plan.DurationWeeks ?? 4,
          Difficulty: plan.Difficulty ?? "beginner",
          IsPublic: plan.IsPublic ?? false,
          Exercises:
            plan.Exercises && plan.Exercises.length > 0
              ? plan.Exercises
              : [
                  {
                    Name: "",
                    Description: "",
                    Sets: 3,
                    Reps: 10,
                    Duration: 0,
                    RestPeriod: 60,
                    VideoUrl: "",
                    ImageUrl: "",
                    MuscleGroups: [],
                  },
                ],
        });
      }
    }
  }, [workoutPlansResponse, planId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (name, checked) => {
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleExerciseChange = (index, field, value) => {
    const updatedExercises = [...formData.Exercises];
    updatedExercises[index][field] = value;
    setFormData((prev) => ({ ...prev, Exercises: updatedExercises }));
  };

  const addExercise = () => {
    setFormData((prev) => ({
      ...prev,
      Exercises: [
        ...prev.Exercises,
        {
          Name: "",
          Description: "",
          Sets: 3,
          Reps: 10,
          Duration: 0,
          RestPeriod: 60,
          VideoUrl: "",
          ImageUrl: "",
          MuscleGroups: [],
        },
      ],
    }));
  };

  const removeExercise = (index) => {
    const updatedExercises = [...formData.Exercises];
    updatedExercises.splice(index, 1);
    setFormData((prev) => ({ ...prev, Exercises: updatedExercises }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateWorkoutPlan(
      {
        workoutPlanId: planId,
        updateData: formData,
      },
      {
        onSuccess: () => {
          navigate("/Trainer/Workout-Plans");
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Edit Workout Plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="Title">Title</Label>
              <Input
                id="Title"
                name="Title"
                value={formData.Title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="DurationWeeks">Duration (weeks)</Label>
              <Input
                id="DurationWeeks"
                name="DurationWeeks"
                type="number"
                min="1"
                value={formData.DurationWeeks}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="Description">Description</Label>
            <Textarea
              id="Description"
              name="Description"
              value={formData.Description}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="Difficulty">Difficulty Level</Label>
              <Select
                value={formData.Difficulty}
                onValueChange={(value) =>
                  handleSelectChange("Difficulty", value)
                }
              >
                <SelectTrigger id="Difficulty">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2 h-full pt-8">
              <Switch
                id="IsPublic"
                checked={formData.IsPublic}
                onCheckedChange={(checked) =>
                  handleSwitchChange("IsPublic", checked)
                }
              />
              <Label htmlFor="IsPublic">Make this plan public</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Exercises</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addExercise}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Exercise
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {formData.Exercises.map((exercise, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">Exercise {index + 1}</h3>
                {formData.Exercises.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExercise(index)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`exercise-name-${index}`}>Exercise Name</Label>
                  <Input id={`exercise-name-${index}`}
                    value={exercise.Name}
                    onChange={(e) =>
                      handleExerciseChange(index, "Name", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`muscle-groups-${index}`}>Muscle Groups</Label>
                  <Input id={`muscle-groups-${index}`}
                    value={exercise.MuscleGroups.join(", ")}
                    onChange={(e) =>
                      handleExerciseChange(
                        index,
                        "MuscleGroups",
                        e.target.value.split(",").map((item) => item.trim())
                      )
                    }
                    placeholder="E.g. Chest, Triceps (comma separated)"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`description-${index}`}>Description</Label>
                <Textarea id={`description-${index}`}
                  value={exercise.Description}
                  onChange={(e) =>
                    handleExerciseChange(index, "Description", e.target.value)
                  }
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`sets-${index}`}>Sets</Label>
                  <Input id={`sets-${index}`}
                    type="number"
                    min="1"
                    value={exercise.Sets}
                    onChange={(e) =>
                      handleExerciseChange(
                        index,
                        "Sets",
                        Number.parseInt(e.target.value)
                      )
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`reps-${index}`}>Reps</Label>
                  <Input id={`reps-${index}`}
                    type="number"
                    min="0"
                    value={exercise.Reps}
                    onChange={(e) =>
                      handleExerciseChange(
                        index,
                        "Reps",
                        Number.parseInt(e.target.value)
                      )
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`duration-sec-${index}`}>Duration (sec)</Label>
                  <Input id={`duration-sec-${index}`}
                    type="number"
                    min="0"
                    value={exercise.Duration}
                    onChange={(e) =>
                      handleExerciseChange(
                        index,
                        "Duration",
                        Number.parseInt(e.target.value)
                      )
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`rest-sec-${index}`}>Rest (sec)</Label>
                  <Input id={`rest-sec-${index}`}
                    type="number"
                    min="0"
                    value={exercise.RestPeriod}
                    onChange={(e) =>
                      handleExerciseChange(
                        index,
                        "RestPeriod",
                        Number.parseInt(e.target.value)
                      )
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`video-url-${index}`}>Video URL</Label>
                  <Input id={`video-url-${index}`}
                    type="url"
                    value={exercise.VideoUrl}
                    onChange={(e) =>
                      handleExerciseChange(index, "VideoUrl", e.target.value)
                    }
                    placeholder="https://example.com/video.mp4"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`image-url-${index}`}>Image URL</Label>
                  <Input id={`image-url-${index}`}
                    type="url"
                    value={exercise.ImageUrl}
                    onChange={(e) =>
                      handleExerciseChange(index, "ImageUrl", e.target.value)
                    }
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/Trainer/Workout-Plans")}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Updating..." : "Update Workout Plan"}
        </Button>
      </div>
    </form>
  );
}
