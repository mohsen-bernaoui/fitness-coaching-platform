"use client"

import type React from "react"
import { useState } from "react"
import { useUpdateWorkoutPlan } from "@/Hooks/Service/Admin/useAdminWorkoutPlans"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Trash2 } from "lucide-react"

interface WorkoutPlanFormProps {
  planId?: string
  initialData?: any
  onSuccess: () => void
  onCancel: () => void
}

export const WorkoutPlanForm: React.FC<WorkoutPlanFormProps> = ({ planId, initialData, onSuccess, onCancel }) => {
  const updateWorkoutPlan = useUpdateWorkoutPlan()

  const [formData, setFormData] = useState({
    Title: initialData?.Title || "",
    Description: initialData?.Description || "",
    DurationWeeks: initialData?.DurationWeeks || "",
    Difficulty: initialData?.Difficulty || "beginner",
    Exercises: initialData?.Exercises || [],
    IsPublic: initialData?.IsPublic !== false,
    IsActive: initialData?.IsActive !== false,
  })

  const [newExercise, setNewExercise] = useState({
    Name: "",
    Description: "",
    Sets: "",
    Reps: "",
    Duration: "",
    RestPeriod: "",
    VideoUrl: "",
    ImageUrl: "",
    MuscleGroups: [] as string[],
  })

  const [newMuscleGroup, setNewMuscleGroup] = useState("")

  const handleInputChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value,
    })
  }

  const handleExerciseInputChange = (field: string, value: any) => {
    setNewExercise({
      ...newExercise,
      [field]: value,
    })
  }

  const handleAddMuscleGroup = () => {
    if (newMuscleGroup.trim()) {
      setNewExercise({
        ...newExercise,
        MuscleGroups: [...newExercise.MuscleGroups, newMuscleGroup.trim()],
      })
      setNewMuscleGroup("")
    }
  }

  const handleRemoveMuscleGroup = (index: number) => {
    setNewExercise({
      ...newExercise,
      MuscleGroups: newExercise.MuscleGroups.filter((_, i) => i !== index),
    })
  }

  const handleAddExercise = () => {
    if (newExercise.Name.trim()) {
      setFormData({
        ...formData,
        Exercises: [
          ...formData.Exercises,
          {
            ...newExercise,
            Sets: newExercise.Sets ? Number.parseInt(newExercise.Sets as string) : undefined,
            Reps: newExercise.Reps ? Number.parseInt(newExercise.Reps as string) : undefined,
            Duration: newExercise.Duration ? Number.parseInt(newExercise.Duration as string) : undefined,
            RestPeriod: newExercise.RestPeriod ? Number.parseInt(newExercise.RestPeriod as string) : undefined,
          },
        ],
      })
      setNewExercise({
        Name: "",
        Description: "",
        Sets: "",
        Reps: "",
        Duration: "",
        RestPeriod: "",
        VideoUrl: "",
        ImageUrl: "",
        MuscleGroups: [],
      })
    }
  }

  const handleRemoveExercise = (index: number) => {
    setFormData({
      ...formData,
      Exercises: formData.Exercises.filter((_: any, i: number) => i !== index),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const dataToSubmit = {
      ...formData,
      DurationWeeks: formData.DurationWeeks ? Number.parseInt(formData.DurationWeeks as string) : undefined,
    }

    if (planId) {
      updateWorkoutPlan.mutate(
        { planId, data: dataToSubmit },
        {
          onSuccess: () => {
            onSuccess()
          },
        },
      )
    } else {
      // In a real app, you would have a createWorkoutPlan mutation
      console.log("Create workout plan with data:", dataToSubmit)
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="exercises">Exercises ({formData.Exercises.length})</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.Title}
                  onChange={(e) => handleInputChange("Title", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the workout plan"
                  className="min-h-[120px]"
                  value={formData.Description}
                  onChange={(e) => handleInputChange("Description", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="durationWeeks">Duration (weeks)</Label>
                  <Input
                    id="durationWeeks"
                    type="number"
                    min="1"
                    value={formData.DurationWeeks}
                    onChange={(e) => handleInputChange("DurationWeeks", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select value={formData.Difficulty} onValueChange={(value) => handleInputChange("Difficulty", value)}>
                    <SelectTrigger id="difficulty">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercises">
          <Card>
            <CardHeader>
              <CardTitle>Exercises</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Current Exercises</h3>
                {formData.Exercises.length === 0 ? (
                  <p className="text-muted-foreground">No exercises added yet. Add some exercises below.</p>
                ) : (
                  <div className="space-y-4">
                    {formData.Exercises.map((exercise: any, index: number) => (
                      <div key={index} className="flex items-start gap-4 rounded-md border p-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{exercise.Name}</h4>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveExercise(index)}
                              className="h-8 w-8 p-0 text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Remove</span>
                            </Button>
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {exercise.Description || "No description"}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {exercise.Sets && exercise.Reps && (
                              <Badge variant="outline">
                                {exercise.Sets} sets × {exercise.Reps} reps
                              </Badge>
                            )}
                            {exercise.Duration && <Badge variant="outline">{exercise.Duration}s duration</Badge>}
                            {exercise.RestPeriod && <Badge variant="outline">{exercise.RestPeriod}s rest</Badge>}
                          </div>
                          {exercise.MuscleGroups && exercise.MuscleGroups.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {exercise.MuscleGroups.map((group: string, idx: number) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {group}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-medium">Add New Exercise</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exerciseName">Exercise Name</Label>
                    <Input
                      id="exerciseName"
                      value={newExercise.Name}
                      onChange={(e) => handleExerciseInputChange("Name", e.target.value)}
                      placeholder="e.g., Barbell Squat"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseDescription">Description</Label>
                    <Input
                      id="exerciseDescription"
                      value={newExercise.Description}
                      onChange={(e) => handleExerciseInputChange("Description", e.target.value)}
                      placeholder="Brief description of the exercise"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exerciseSets">Sets</Label>
                    <Input
                      id="exerciseSets"
                      type="number"
                      min="0"
                      value={newExercise.Sets}
                      onChange={(e) => handleExerciseInputChange("Sets", e.target.value)}
                      placeholder="e.g., 3"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseReps">Reps</Label>
                    <Input
                      id="exerciseReps"
                      type="number"
                      min="0"
                      value={newExercise.Reps}
                      onChange={(e) => handleExerciseInputChange("Reps", e.target.value)}
                      placeholder="e.g., 12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseDuration">Duration (seconds)</Label>
                    <Input
                      id="exerciseDuration"
                      type="number"
                      min="0"
                      value={newExercise.Duration}
                      onChange={(e) => handleExerciseInputChange("Duration", e.target.value)}
                      placeholder="e.g., 60"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseRestPeriod">Rest Period (seconds)</Label>
                    <Input
                      id="exerciseRestPeriod"
                      type="number"
                      min="0"
                      value={newExercise.RestPeriod}
                      onChange={(e) => handleExerciseInputChange("RestPeriod", e.target.value)}
                      placeholder="e.g., 90"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exerciseVideoUrl">Video URL</Label>
                    <Input
                      id="exerciseVideoUrl"
                      value={newExercise.VideoUrl}
                      onChange={(e) => handleExerciseInputChange("VideoUrl", e.target.value)}
                      placeholder="e.g., https://youtube.com/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exerciseImageUrl">Image URL</Label>
                    <Input
                      id="exerciseImageUrl"
                      value={newExercise.ImageUrl}
                      onChange={(e) => handleExerciseInputChange("ImageUrl", e.target.value)}
                      placeholder="e.g., https://example.com/image.jpg"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exerciseMuscleGroups">Muscle Groups</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="exerciseMuscleGroups"
                      placeholder="Add a muscle group"
                      value={newMuscleGroup}
                      onChange={(e) => setNewMuscleGroup(e.target.value)}
                    />
                    <Button type="button" onClick={handleAddMuscleGroup}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {newExercise.MuscleGroups.map((group, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        {group}
                        <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemoveMuscleGroup(index)} />
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={handleAddExercise}
                  className="w-full"
                  disabled={!newExercise.Name.trim()}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Exercise
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Plan Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.IsActive}
                  onCheckedChange={(checked) => handleInputChange("IsActive", checked)}
                />
                <Label htmlFor="isActive">Active</Label>
                <p className="text-sm text-muted-foreground ml-2">When active, this plan can be assigned to clients.</p>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isPublic"
                  checked={formData.IsPublic}
                  onCheckedChange={(checked) => handleInputChange("IsPublic", checked)}
                />
                <Label htmlFor="isPublic">Public</Label>
                <p className="text-sm text-muted-foreground ml-2">
                  When public, this plan is visible to all trainers in the system.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={updateWorkoutPlan.isLoading}>
          {planId ? "Update Workout Plan" : "Create Workout Plan"}
        </Button>
      </div>
    </form>
  )
}
