

import type React from "react"
import { useState } from "react"
import { useUpdateClient } from "@/Hooks/Service/Admin/useAdminClients"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface ClientFormProps {
  clientId?: string
  initialData?: any
  onSuccess: () => void
  onCancel: () => void
}

export const ClientForm: React.FC<ClientFormProps> = ({ clientId, initialData, onSuccess, onCancel }) => {
  const updateClient = useUpdateClient()

  const [formData, setFormData] = useState({
    user: {
      // Client model fields
      FitnessGoals: initialData?.FitnessGoals || [],
      PreferredWorkoutTypes: initialData?.PreferredWorkoutTypes || [],
      DietaryPreferences: initialData?.DietaryPreferences || [],
      Restrictions: initialData?.Restrictions || [],
    },
    userInformation: {
      // UserInformation model fields
      FirstName: initialData?.info?.FirstName || "",
      LastName: initialData?.info?.LastName || "",
      PhoneNumber: initialData?.info?.PhoneNumber || "",
      Gender: initialData?.info?.Gender || "Male",
      Height: initialData?.info?.Height || "",
      Weight: initialData?.info?.Weight || "",
      FitnessLevel: initialData?.info?.FitnessLevel || "beginner",
      Address: {
        Country: initialData?.info?.Address?.Country || "",
        State: initialData?.info?.Address?.State || "",
        City: initialData?.info?.Address?.City || "",
        ZipCode: initialData?.info?.Address?.ZipCode || "",
        Street: initialData?.info?.Address?.Street || "",
      },
    },
  })

  // For handling array fields with input
  const [newGoal, setNewGoal] = useState("")
  const [newWorkoutType, setNewWorkoutType] = useState("")
  const [newDietaryPreference, setNewDietaryPreference] = useState("")
  const [newRestriction, setNewRestriction] = useState("")

  const handleInputChange = (section: "user" | "userInformation", field: string, value: any) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value,
      },
    })
  }

  const handleAddressChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      userInformation: {
        ...formData.userInformation,
        Address: {
          ...formData.userInformation.Address,
          [field]: value,
        },
      },
    })
  }

  const handleAddItem = (
    field: keyof typeof formData.user,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (value.trim()) {
      setFormData({
        ...formData,
        user: {
          ...formData.user,
          [field]: [...formData.user[field], value.trim()],
        },
      })
      setter("")
    }
  }

  const handleRemoveItem = (field: keyof typeof formData.user, index: number) => {
    setFormData({
      ...formData,
      user: {
        ...formData.user,
        [field]: formData.user[field].filter((_: any, i: number) => i !== index),
      },
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (clientId) {
      updateClient.mutate(
        { clientId, data: formData },
        {
          onSuccess: () => {
            onSuccess()
          },
        },
      )
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="physical">Physical Info</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="personal">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.userInformation.FirstName}
                    onChange={(e) => handleInputChange("userInformation", "FirstName", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.userInformation.LastName}
                    onChange={(e) => handleInputChange("userInformation", "LastName", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    value={formData.userInformation.PhoneNumber}
                    onChange={(e) => handleInputChange("userInformation", "PhoneNumber", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select
                    value={formData.userInformation.Gender}
                    onValueChange={(value) => handleInputChange("userInformation", "Gender", value)}
                  >
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Input id="address"
                    placeholder="Country"
                    value={formData.userInformation.Address.Country}
                    onChange={(e) => handleAddressChange("Country", e.target.value)}
                    required
                  />
                  <Input aria-label="State"
                    placeholder="State"
                    value={formData.userInformation.Address.State}
                    onChange={(e) => handleAddressChange("State", e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <Input aria-label="City"
                    placeholder="City"
                    value={formData.userInformation.Address.City}
                    onChange={(e) => handleAddressChange("City", e.target.value)}
                    required
                  />
                  <Input aria-label="Zip Code"
                    placeholder="Zip Code"
                    value={formData.userInformation.Address.ZipCode}
                    onChange={(e) => handleAddressChange("ZipCode", e.target.value)}
                    required
                  />
                </div>
                <Input aria-label="Street"
                  placeholder="Street"
                  className="mt-2"
                  value={formData.userInformation.Address.Street}
                  onChange={(e) => handleAddressChange("Street", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="physical">
          <Card>
            <CardHeader>
              <CardTitle>Physical Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.userInformation.Height}
                    onChange={(e) => handleInputChange("userInformation", "Height", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.userInformation.Weight}
                    onChange={(e) => handleInputChange("userInformation", "Weight", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fitnessLevel">Fitness Level</Label>
                <Select
                  value={formData.userInformation.FitnessLevel}
                  onValueChange={(value) => handleInputChange("userInformation", "FitnessLevel", value)}
                >
                  <SelectTrigger id="fitnessLevel">
                    <SelectValue placeholder="Select fitness level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences">
          <Card>
            <CardHeader>
              <CardTitle>Preferences & Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fitness-goals">Fitness Goals</Label>
                <div className="flex items-center gap-2">
                  <Input id="fitness-goals"
                    placeholder="Add a fitness goal"
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                  />
                  <Button type="button" onClick={() => handleAddItem("FitnessGoals", newGoal, setNewGoal)}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.user.FitnessGoals.map((goal: string, index: number) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {goal}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemoveItem("FitnessGoals", index)} />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferred-workout-types">Preferred Workout Types</Label>
                <div className="flex items-center gap-2">
                  <Input id="preferred-workout-types"
                    placeholder="Add a workout type"
                    value={newWorkoutType}
                    onChange={(e) => setNewWorkoutType(e.target.value)}
                  />
                  <Button
                    type="button"
                    onClick={() => handleAddItem("PreferredWorkoutTypes", newWorkoutType, setNewWorkoutType)}
                  >
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.user.PreferredWorkoutTypes.map((type: string, index: number) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {type}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => handleRemoveItem("PreferredWorkoutTypes", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dietary-preferences">Dietary Preferences</Label>
                <div className="flex items-center gap-2">
                  <Input id="dietary-preferences"
                    placeholder="Add a dietary preference"
                    value={newDietaryPreference}
                    onChange={(e) => setNewDietaryPreference(e.target.value)}
                  />
                  <Button
                    type="button"
                    onClick={() => handleAddItem("DietaryPreferences", newDietaryPreference, setNewDietaryPreference)}
                  >
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.user.DietaryPreferences.map((preference: string, index: number) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {preference}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => handleRemoveItem("DietaryPreferences", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="restrictions">Restrictions</Label>
                <div className="flex items-center gap-2">
                  <Input id="restrictions"
                    placeholder="Add a restriction"
                    value={newRestriction}
                    onChange={(e) => setNewRestriction(e.target.value)}
                  />
                  <Button
                    type="button"
                    onClick={() => handleAddItem("Restrictions", newRestriction, setNewRestriction)}
                  >
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.user.Restrictions.map((restriction: string, index: number) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {restriction}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemoveItem("Restrictions", index)} />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={updateClient.isLoading}>
          {clientId ? "Update Client" : "Create Client"}
        </Button>
      </div>
    </form>
  )
}
