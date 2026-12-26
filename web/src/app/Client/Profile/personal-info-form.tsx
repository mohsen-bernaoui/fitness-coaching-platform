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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/Hooks/UI/use-toast";

export default function PersonalInfoForm({ profileData }) {
  const { updatePersonalInfo } = useClientProfile();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Phone: "",
    DateOfBirth: "",
    Gender: "",
    Height: "",
    Weight: "",
    Address: {
      Street: "",
      City: "",
      State: "",
      ZipCode: "",
      Country: "",
    },
  });

  // Initialize form with profile data when available
  useEffect(() => {
    if (profileData?.UserInformation) {
      const userInfo = profileData.UserInformation;

      // Format date to YYYY-MM-DD for input type="date"
      const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toISOString().split("T")[0];
      };

      setFormData({
        FirstName: userInfo.FirstName || "",
        LastName: userInfo.LastName || "",
        Email: profileData.User?.email || "",
        Phone: userInfo.PhoneNumber || "",
        DateOfBirth: formatDate(userInfo.Dateofbirth),
        Gender: userInfo.Gender || "",
        Height: userInfo.Height?.toString() || "",
        Weight: userInfo.Weight?.toString() || "",
        Address: {
          Street: userInfo.Address?.Street || "",
          City: userInfo.Address?.City || "",
          State: userInfo.Address?.State || "",
          ZipCode: userInfo.Address?.ZipCode || "",
          Country: userInfo.Address?.Country || "",
        },
      });
    }
  }, [profileData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePersonalInfo.mutateAsync(formData);
      toast({
        title: "Success",
        description: "Personal information updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update personal information",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Update your personal details</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="FirstName"
                placeholder="First Name"
                value={formData.FirstName}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="LastName"
                placeholder="Last Name"
                value={formData.LastName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="Email"
                type="email"
                placeholder="Email"
                value={formData.Email}
                onChange={handleChange}
                disabled
              />
              <p className="text-xs text-muted-foreground">
                Contact support to change your email
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="Phone"
                placeholder="Phone"
                value={formData.Phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input
                id="dob"
                name="DateOfBirth"
                type="date"
                value={formData.DateOfBirth}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={formData.Gender}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, Gender: value }))
                }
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
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                name="Height"
                type="number"
                placeholder="Height"
                value={formData.Height}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              name="Weight"
              type="number"
              placeholder="Weight"
              value={formData.Weight}
              onChange={handleChange}
            />
          </div>

          <div>
            <h3 className="text-sm font-medium mb-2">Address</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="street">Street</Label>
                <Input
                  id="street"
                  name="Address.Street"
                  placeholder="Street"
                  value={formData.Address.Street}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    name="Address.City"
                    placeholder="City"
                    value={formData.Address.City}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State/Province</Label>
                  <Input
                    id="state"
                    name="Address.State"
                    placeholder="State/Province"
                    value={formData.Address.State}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="zipCode">Zip/Postal Code</Label>
                  <Input
                    id="zipCode"
                    name="Address.ZipCode"
                    placeholder="Zip/Postal Code"
                    value={formData.Address.ZipCode}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    name="Address.Country"
                    placeholder="Country"
                    value={formData.Address.Country}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={updatePersonalInfo.isLoading}
          >
            {updatePersonalInfo.isLoading ? "Saving..." : "Save Information"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
