import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { UserRole } from "@/Types/User/User";
import { X, Plus, Instagram, Facebook, Youtube } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RoleInfoStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  isLoading: boolean;
}

export default function RoleInfoStep({
  formData,
  updateFormData,
  onNext,
  onBack,
  isLoading,
}: RoleInfoStepProps) {
  const [newGoal, setNewGoal] = useState("");
  const [newWorkoutType, setNewWorkoutType] = useState("");
  const [newDietaryPreference, setNewDietaryPreference] = useState("");
  const [newRestriction, setNewRestriction] = useState("");
  const [newCertification, setNewCertification] = useState("");
  const [errors, setErrors] = useState({
    goals: "",
    workoutTypes: "",
    specialty: "",
    certifications: "",
    experienceYears: "",
  });

  const validateForm = () => {
    const newErrors = {
      goals: "",
      workoutTypes: "",
      specialty: "",
      certifications: "",
      experienceYears: "",
    };

    if (formData.role === UserRole.CLIENT) {
      if (formData.roleInformation.FitnessGoals.length === 0) {
        newErrors.goals = "Please add at least one fitness goal";
      }

      if (formData.roleInformation.PreferredWorkoutTypes.length === 0) {
        newErrors.workoutTypes =
          "Please add at least one preferred workout type";
      }
    } else if (formData.role === UserRole.TRAINER) {
      if (!formData.roleInformation.Specialty) {
        newErrors.specialty = "Specialty is required";
      }

      if (formData.roleInformation.Certifications.length === 0) {
        newErrors.certifications = "Please add at least one certification";
      }

      // Zero is a valid answer: a new trainer.
      if (formData.roleInformation.ExperienceYears == null) {
        newErrors.experienceYears = "Experience years is required";
      }
    }

    setErrors(newErrors);

    return !Object.values(newErrors).some((error) => error);
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const updateRoleInfo = (field: string, value: any) => {
    updateFormData({
      roleInformation: {
        ...formData.roleInformation,
        [field]: value,
      },
    });
  };

  const addItem = (
    field: string,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (value.trim()) {
      updateFormData({
        roleInformation: {
          ...formData.roleInformation,
          [field]: [...(formData.roleInformation?.[field] || []), value.trim()],
        },
      });
      setter("");
    }
  };

  const removeItem = (field: string, index: number) => {
    if (!formData.roleInformation?.[field]) return;

    const newArray = [...formData.roleInformation[field]];
    newArray.splice(index, 1);
    updateRoleInfo(field, newArray);
  };

  const updateSocialMedia = (platform: string, value: string) => {
    updateFormData({
      roleInformation: {
        ...formData.roleInformation,
        SocialMediaLinks: {
          ...formData.roleInformation.SocialMediaLinks,
          [platform]: value,
        },
      },
    });
  };

  // Render different forms based on selected role
  if (formData.role === UserRole.CLIENT) {
    return (
      <Card className="border-none shadow-none">
        <CardContent className="p-0">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Client Information</h1>
              <p className="text-muted-foreground">
                Tell us about your fitness journey
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Fitness Goals</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.roleInformation?.FitnessGoals?.map(
                    (goal: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {goal}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0"
                          onClick={() => removeItem("FitnessGoals", index)}
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </Badge>
                    )
                  ) || null}
                </div>
                <div className="flex gap-2">
                  <Input aria-label="Add a fitness goal"
                    placeholder="Add a fitness goal"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem("FitnessGoals", newGoal, setNewGoal);
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() => addItem("FitnessGoals", newGoal, setNewGoal)}
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </div>
                {errors.goals && (
                  <p className="text-sm text-destructive">{errors.goals}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Preferred Workout Types</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.roleInformation?.PreferredWorkoutTypes?.map(
                    (type: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {type}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0"
                          onClick={() =>
                            removeItem("PreferredWorkoutTypes", index)
                          }
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </Badge>
                    )
                  ) || null}
                </div>
                <div className="flex gap-2">
                  <Input aria-label="Add a workout type"
                    placeholder="Add a workout type"
                    value={newWorkoutType}
                    onChange={(e) => setNewWorkoutType(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(
                          "PreferredWorkoutTypes",
                          newWorkoutType,
                          setNewWorkoutType
                        );
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() =>
                      addItem(
                        "PreferredWorkoutTypes",
                        newWorkoutType,
                        setNewWorkoutType
                      )
                    }
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </div>
                {errors.workoutTypes && (
                  <p className="text-sm text-destructive">
                    {errors.workoutTypes}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Dietary Preferences</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.roleInformation?.DietaryPreferences?.map(
                    (pref: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {pref}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0"
                          onClick={() =>
                            removeItem("DietaryPreferences", index)
                          }
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </Badge>
                    )
                  ) || null}
                </div>
                <div className="flex gap-2">
                  <Input aria-label="Add a dietary preference"
                    placeholder="Add a dietary preference"
                    value={newDietaryPreference}
                    onChange={(e) => setNewDietaryPreference(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(
                          "DietaryPreferences",
                          newDietaryPreference,
                          setNewDietaryPreference
                        );
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() =>
                      addItem(
                        "DietaryPreferences",
                        newDietaryPreference,
                        setNewDietaryPreference
                      )
                    }
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Restrictions or Limitations</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.roleInformation?.Restrictions?.map(
                    (restriction: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {restriction}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0"
                          onClick={() => removeItem("Restrictions", index)}
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </Badge>
                    )
                  ) || null}
                </div>
                <div className="flex gap-2">
                  <Input aria-label="Add a restriction"
                    placeholder="Add a restriction"
                    value={newRestriction}
                    onChange={(e) => setNewRestriction(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(
                          "Restrictions",
                          newRestriction,
                          setNewRestriction
                        );
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() =>
                      addItem("Restrictions", newRestriction, setNewRestriction)
                    }
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={onBack} disabled={isLoading}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={isLoading}>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  } else if (formData.role === UserRole.TRAINER) {
    return (
      <Card className="border-none shadow-none">
        <CardContent className="p-0">
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Trainer Information</h1>
              <p className="text-muted-foreground">
                Tell us about your expertise
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="specialty">Specialty</Label>
                <Input
                  id="specialty"
                  placeholder="Your main area of expertise"
                  value={formData.roleInformation.Specialty}
                  onChange={(e) => updateRoleInfo("Specialty", e.target.value)}
                />
                {errors.specialty && (
                  <p className="text-sm text-destructive">{errors.specialty}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Certifications</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.roleInformation?.Certifications?.map(
                    (cert: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {cert}
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-4 w-4 p-0"
                          onClick={() => removeItem("Certifications", index)}
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </Badge>
                    )
                  ) || null}
                </div>
                <div className="flex gap-2">
                  <Input aria-label="Add a certification"
                    placeholder="Add a certification"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem(
                          "Certifications",
                          newCertification,
                          setNewCertification
                        );
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="icon"
                    onClick={() =>
                      addItem(
                        "Certifications",
                        newCertification,
                        setNewCertification
                      )
                    }
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add</span>
                  </Button>
                </div>
                {errors.certifications && (
                  <p className="text-sm text-destructive">
                    {errors.certifications}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="experienceYears">Years of Experience</Label>
                <Select
                  value={formData.roleInformation.ExperienceYears.toString()}
                  onValueChange={(value) =>
                    updateRoleInfo("ExperienceYears", Number.parseInt(value))
                  }
                >
                  <SelectTrigger id="experienceYears">
                    <SelectValue placeholder="Select years of experience" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 21 }, (_, i) => i).map((year) => (
                      <SelectItem key={year} value={year.toString()}>
                        {year} {year === 1 ? "year" : "years"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.experienceYears && (
                  <p className="text-sm text-destructive">
                    {errors.experienceYears}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell potential clients about yourself"
                  value={formData.roleInformation.Bio}
                  onChange={(e) => updateRoleInfo("Bio", e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-4">
                <Label>Social Media Links</Label>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Instagram className="h-5 w-5 text-muted-foreground" />
                    <Input aria-label="Instagram username"
                      placeholder="Instagram username"
                      value={
                        formData.roleInformation.SocialMediaLinks?.instagram ||
                        ""
                      }
                      onChange={(e) =>
                        updateSocialMedia("instagram", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Youtube className="h-5 w-5 text-muted-foreground" />
                    <Input aria-label="YouTube channel"
                      placeholder="YouTube channel"
                      value={
                        formData.roleInformation.SocialMediaLinks?.youtube || ""
                      }
                      onChange={(e) =>
                        updateSocialMedia("youtube", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Facebook className="h-5 w-5 text-muted-foreground" />
                    <Input aria-label="Facebook profile"
                      placeholder="Facebook profile"
                      value={
                        formData.roleInformation.SocialMediaLinks?.facebook ||
                        ""
                      }
                      onChange={(e) =>
                        updateSocialMedia("facebook", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={onBack} disabled={isLoading}>
                Back
              </Button>
              <Button onClick={handleNext} disabled={isLoading}>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
}
