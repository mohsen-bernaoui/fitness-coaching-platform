import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

interface PersonalInfoStepProps {
  formData: any
  updateFormData: (data: any) => void
  onNext: () => void
  onBack: () => void
  isFirstStep: boolean
  isLastStep: boolean
  isLoading: boolean
}

export default function PersonalInfoStep({
  formData,
  updateFormData,
  onNext,
  onBack,
  isLoading,
}: PersonalInfoStepProps) {
  const [errors, setErrors] = useState({
    FirstName: "",
    LastName: "",
    PhoneNumber: "",
    Country: "",
    State: "",
    City: "",
  })

  const validateForm = () => {
    const newErrors = {
      FirstName: "",
      LastName: "",
      PhoneNumber: "",
      Country: "",
      State: "",
      City: "",
    }

    const { userInformation } = formData

    if (!userInformation.FirstName) {
      newErrors.FirstName = "First name is required"
    }

    if (!userInformation.LastName) {
      newErrors.LastName = "Last name is required"
    }

    if (!userInformation.PhoneNumber) {
      newErrors.PhoneNumber = "Phone number is required"
    }

    if (!userInformation.Address.Country) {
      newErrors.Country = "Country is required"
    }

    if (!userInformation.Address.State) {
      newErrors.State = "State is required"
    }

    if (!userInformation.Address.City) {
      newErrors.City = "City is required"
    }

    setErrors(newErrors)

    return !Object.values(newErrors).some((error) => error)
  }

  const handleNext = () => {
    if (validateForm()) {
      onNext()
    }
  }

  const updateUserInfo = (field: string, value: any) => {
    updateFormData({
      userInformation: {
        ...formData.userInformation,
        [field]: value,
      },
    })
  }

  const updateAddress = (field: string, value: string) => {
    updateFormData({
      userInformation: {
        ...formData.userInformation,
        Address: {
          ...formData.userInformation.Address,
          [field]: value,
        },
      },
    })
  }

  // Generate height options (in cm, from 140cm to 220cm)
  const heightOptions = Array.from({ length: 81 }, (_, i) => i + 140)

  // Generate weight options (in kg, from 40kg to 150kg)
  const weightOptions = Array.from({ length: 111 }, (_, i) => i + 40)

  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-0">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Personal Information</h2>
            <p className="text-muted-foreground">Tell us about yourself</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.userInformation.FirstName}
                onChange={(e) => updateUserInfo("FirstName", e.target.value)}
              />
              {errors.FirstName && <p className="text-sm text-destructive">{errors.FirstName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.userInformation.LastName}
                onChange={(e) => updateUserInfo("LastName", e.target.value)}
              />
              {errors.LastName && <p className="text-sm text-destructive">{errors.LastName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                value={formData.userInformation.PhoneNumber}
                onChange={(e) => updateUserInfo("PhoneNumber", e.target.value)}
              />
              {errors.PhoneNumber && <p className="text-sm text-destructive">{errors.PhoneNumber}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.userInformation.Dateofbirth ? (
                      format(formData.userInformation.Dateofbirth, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.userInformation.Dateofbirth}
                    onSelect={(date) => updateUserInfo("Dateofbirth", date)}
                    initialFocus
                    disabled={(date) => date > new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Gender</Label>
              <RadioGroup
                value={formData.userInformation.Gender}
                onValueChange={(value) => updateUserInfo("Gender", value)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Male" id="male" />
                  <Label htmlFor="male">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Female" id="female" />
                  <Label htmlFor="female">Female</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Fitness Level</Label>
              <RadioGroup
                value={formData.userInformation.FitnessLevel}
                onValueChange={(value: "beginner" | "intermediate" | "advanced") =>
                  updateUserInfo("FitnessLevel", value)
                }
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="beginner" id="beginner" />
                  <Label htmlFor="beginner">Beginner</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="intermediate" id="intermediate" />
                  <Label htmlFor="intermediate">Intermediate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="advanced" id="advanced" />
                  <Label htmlFor="advanced">Advanced</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Physical Information</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Select
                  value={formData.userInformation.Height.toString()}
                  onValueChange={(value) => updateUserInfo("Height", Number.parseInt(value))}
                >
                  <SelectTrigger id="height">
                    <SelectValue placeholder="Select height" />
                  </SelectTrigger>
                  <SelectContent>
                    {heightOptions.map((height) => (
                      <SelectItem key={height} value={height.toString()}>
                        {height} cm
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Select
                  value={formData.userInformation.Weight.toString()}
                  onValueChange={(value) => updateUserInfo("Weight", Number.parseInt(value))}
                >
                  <SelectTrigger id="weight">
                    <SelectValue placeholder="Select weight" />
                  </SelectTrigger>
                  <SelectContent>
                    {weightOptions.map((weight) => (
                      <SelectItem key={weight} value={weight.toString()}>
                        {weight} kg
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium">Address</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={formData.userInformation.Address.Country}
                  onChange={(e) => updateAddress("Country", e.target.value)}
                />
                {errors.Country && <p className="text-sm text-destructive">{errors.Country}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State/Province</Label>
                <Input
                  id="state"
                  value={formData.userInformation.Address.State}
                  onChange={(e) => updateAddress("State", e.target.value)}
                />
                {errors.State && <p className="text-sm text-destructive">{errors.State}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.userInformation.Address.City}
                  onChange={(e) => updateAddress("City", e.target.value)}
                />
                {errors.City && <p className="text-sm text-destructive">{errors.City}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="zipCode">Zip Code</Label>
                <Input
                  id="zipCode"
                  value={formData.userInformation.Address.ZipCode}
                  onChange={(e) => updateAddress("ZipCode", e.target.value)}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street"
                  value={formData.userInformation.Address.Street}
                  onChange={(e) => updateAddress("Street", e.target.value)}
                />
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
  )
}
