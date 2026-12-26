

import type React from "react"
import { useState } from "react"
import { useUpdateTrainer } from "@/Hooks/Service/Admin/useAdminTrainers"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface TrainerFormProps {
  trainerId?: string
  initialData?: any
  onSuccess: () => void
  onCancel: () => void
}

export const TrainerForm: React.FC<TrainerFormProps> = ({ trainerId, initialData, onSuccess, onCancel }) => {
  const updateTrainer = useUpdateTrainer()

  const [formData, setFormData] = useState({
    user: {
      // Trainer model fields
      Specialty: initialData?.Specialty || "",
      Certifications: initialData?.Certifications || [],
      Bio: initialData?.Bio || "",
      ExperienceYears: initialData?.ExperienceYears || "",
      AvailableForHire: initialData?.AvailableForHire !== false,
      SocialMediaLinks: {
        instagram: initialData?.SocialMediaLinks?.instagram || "",
        youtube: initialData?.SocialMediaLinks?.youtube || "",
        facebook: initialData?.SocialMediaLinks?.facebook || "",
      },
    },
    userInformation: {
      // UserInformation model fields
      FirstName: initialData?.info?.FirstName || "",
      LastName: initialData?.info?.LastName || "",
      PhoneNumber: initialData?.info?.PhoneNumber || "",
      Gender: initialData?.info?.Gender || "Male",
      Height: initialData?.info?.Height || "",
      Weight: initialData?.info?.Weight || "",
      FitnessLevel: initialData?.info?.FitnessLevel || "advanced",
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
  const [newCertification, setNewCertification] = useState("")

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

  const handleSocialMediaChange = (platform: string, value: string) => {
    setFormData({
      ...formData,
      user: {
        ...formData.user,
        SocialMediaLinks: {
          ...formData.user.SocialMediaLinks,
          [platform]: value,
        },
      },
    })
  }

  const handleAddCertification = () => {
    if (newCertification.trim()) {
      setFormData({
        ...formData,
        user: {
          ...formData.user,
          Certifications: [...formData.user.Certifications, newCertification.trim()],
        },
      })
      setNewCertification("")
    }
  }

  const handleRemoveCertification = (index: number) => {
    setFormData({
      ...formData,
      user: {
        ...formData.user,
        Certifications: formData.user.Certifications.filter((_: any, i: number) => i !== index),
      },
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (trainerId) {
      updateTrainer.mutate(
        { trainerId, data: formData },
        {
          onSuccess: () => {
            onSuccess()
          },
        },
      )
    } else {
      // In a real app, you would have a createTrainer mutation
      console.log("Create trainer with data:", formData)
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="professional">Professional Info</TabsTrigger>
          <TabsTrigger value="social">Social & Bio</TabsTrigger>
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
                <Label>Address</Label>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Country"
                    value={formData.userInformation.Address.Country}
                    onChange={(e) => handleAddressChange("Country", e.target.value)}
                    required
                  />
                  <Input
                    placeholder="State"
                    value={formData.userInformation.Address.State}
                    onChange={(e) => handleAddressChange("State", e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <Input
                    placeholder="City"
                    value={formData.userInformation.Address.City}
                    onChange={(e) => handleAddressChange("City", e.target.value)}
                    required
                  />
                  <Input
                    placeholder="Zip Code"
                    value={formData.userInformation.Address.ZipCode}
                    onChange={(e) => handleAddressChange("ZipCode", e.target.value)}
                    required
                  />
                </div>
                <Input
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

        <TabsContent value="professional">
          <Card>
            <CardHeader>
              <CardTitle>Professional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="specialty">Specialty</Label>
                  <Input
                    id="specialty"
                    value={formData.user.Specialty}
                    onChange={(e) => handleInputChange("user", "Specialty", e.target.value)}
                    placeholder="e.g., Weight Loss, Strength Training"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experienceYears">Years of Experience</Label>
                  <Input
                    id="experienceYears"
                    type="number"
                    min="0"
                    value={formData.user.ExperienceYears}
                    onChange={(e) => handleInputChange("user", "ExperienceYears", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="certifications">Certifications</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="certifications"
                    placeholder="Add a certification"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                  />
                  <Button type="button" onClick={handleAddCertification}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.user.Certifications.map((cert: string, index: number) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {cert}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => handleRemoveCertification(index)} />
                    </Badge>
                  ))}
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

              <div className="flex items-center space-x-2">
                <Switch
                  id="availableForHire"
                  checked={formData.user.AvailableForHire}
                  onCheckedChange={(checked) => handleInputChange("user", "AvailableForHire", checked)}
                />
                <Label htmlFor="availableForHire">Available for hire</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social">
          <Card>
            <CardHeader>
              <CardTitle>Social Media & Bio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Write a short bio about yourself"
                  className="min-h-[120px]"
                  value={formData.user.Bio}
                  onChange={(e) => handleInputChange("user", "Bio", e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium">Social Media Links</h3>
                <div className="space-y-2">
                  <Label htmlFor="instagram">Instagram</Label>
                  <div className="flex items-center">
                    <span className="bg-muted px-3 py-2 rounded-l-md border border-r-0 border-input text-muted-foreground">
                      @
                    </span>
                    <Input
                      id="instagram"
                      placeholder="username"
                      className="rounded-l-none"
                      value={formData.user.SocialMediaLinks.instagram}
                      onChange={(e) => handleSocialMediaChange("instagram", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="youtube">YouTube</Label>
                  <Input
                    id="youtube"
                    placeholder="channel name or URL"
                    value={formData.user.SocialMediaLinks.youtube}
                    onChange={(e) => handleSocialMediaChange("youtube", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook</Label>
                  <Input
                    id="facebook"
                    placeholder="username or page name"
                    value={formData.user.SocialMediaLinks.facebook}
                    onChange={(e) => handleSocialMediaChange("facebook", e.target.value)}
                  />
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
        <Button type="submit" disabled={updateTrainer.isLoading}>
          {trainerId ? "Update Trainer" : "Create Trainer"}
        </Button>
      </div>
    </form>
  )
}
