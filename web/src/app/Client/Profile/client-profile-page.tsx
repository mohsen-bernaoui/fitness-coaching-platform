import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useClientProfileQuery } from "@/Hooks/Service/Client/Use-Profile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Settings,
  Camera,
  Calendar,
  Phone,
  MapPin,
  Ruler,
  Weight,
  Activity,
  Dumbbell,
  Utensils,
  AlertTriangle,
} from "lucide-react";
import PersonalInfoForm from "./personal-info-form";
import FitnessGoalsForm from "./fitness-goals-form";
import WorkoutPreferencesForm from "./workout-preferences-form";
import DietaryRestrictionsForm from "./dietary-restrictions-form";

export default function ClientProfilePage() {
  const navigate = useNavigate();
  const { data: profileData, isLoading } = useClientProfileQuery();
  const [activeTab, setActiveTab] = useState("overview");
  const [editMode, setEditMode] = useState(false);

  const getInitials = (firstName = "", lastName = "") => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const calculateAge = (dateString) => {
    if (!dateString) return "N/A";
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const userInfo = profileData?.UserInformation ?? {};
  const clientInfo = profileData?.Client ?? {};

  return (
    <div className="space-y-6">
      {/* Profile Header Card */}
      <Card className="border-0 shadow-md overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-primary relative">
          <Button
            variant="secondary"
            size="sm"
            className="absolute right-4 top-4 gap-1"
          >
            <Camera className="h-4 w-4" />
            <span>Change Cover</span>
          </Button>
        </div>
        <CardContent className="pt-0 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 -mt-12">
            <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-white dark:border-gray-900 shadow-md">
                <AvatarImage
                  src="/placeholder-avatar.jpg"
                  alt={userInfo?.FirstName || "User"}
                />
                <AvatarFallback className="text-xl bg-primary/10 text-primary">
                  {getInitials(userInfo?.FirstName, userInfo?.LastName)}
                </AvatarFallback>
              </Avatar>
              <Button
                variant="secondary"
                size="icon"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-md"
              >
                <Camera className="h-4 w-4" />
                <span className="sr-only">Change profile picture</span>
              </Button>
            </div>
            <div className="pt-12 md:pt-0">
              <h2 className="text-2xl font-bold">
                {userInfo?.FirstName} {userInfo?.LastName}
              </h2>
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Client</span>
                <span className="text-xs">•</span>
                <Badge variant="outline" className="text-xs font-normal">
                  {userInfo?.FitnessLevel?.charAt(0).toUpperCase() +
                    userInfo?.FitnessLevel?.slice(1) || "Beginner"}
                </Badge>
              </div>
            </div>
            <div className="ml-auto mt-4 md:mt-0">
              <Button
                variant="outline"
                onClick={() => setEditMode(!editMode)}
                className="gap-2"
              >
                <Settings className="h-4 w-4" />
                {editMode ? "View Profile" : "Edit Profile"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Content */}
      {editMode ? (
        <Tabs defaultValue="goals" className="space-y-4">
          <TabsList className="grid grid-cols-2 md:grid-cols-4">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="goals">Fitness Goals</TabsTrigger>
            <TabsTrigger value="workout">Workout Preferences</TabsTrigger>
            <TabsTrigger value="dietary">Dietary Restrictions</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <PersonalInfoForm profileData={profileData} />
          </TabsContent>

          <TabsContent value="goals">
            <FitnessGoalsForm profileData={profileData} />
          </TabsContent>

          <TabsContent value="workout">
            <WorkoutPreferencesForm profileData={profileData} />
          </TabsContent>

          <TabsContent value="dietary">
            <DietaryRestrictionsForm profileData={profileData} />
          </TabsContent>
        </Tabs>
      ) : (
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-4"
        >
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="fitness">Fitness Profile</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Full Name
                      </h3>
                      <p className="text-base">
                        {userInfo?.FirstName} {userInfo?.LastName}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-4 w-4" /> Date of Birth
                      </h3>
                      <p className="text-base">
                        {formatDate(userInfo?.Dateofbirth)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {calculateAge(userInfo?.Dateofbirth)} years old
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <Phone className="h-4 w-4" /> Phone Number
                      </h3>
                      <p className="text-base">
                        {userInfo?.PhoneNumber || "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> Address
                      </h3>
                      {userInfo?.Address?.Street ? (
                        <div>
                          <p className="text-base">{userInfo.Address.Street}</p>
                          <p className="text-base">
                            {userInfo.Address.City}, {userInfo.Address.State}{" "}
                            {userInfo.Address.ZipCode}
                          </p>
                          <p className="text-base">
                            {userInfo.Address.Country}
                          </p>
                        </div>
                      ) : (
                        <p className="text-base">Address not provided</p>
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">
                        Gender
                      </h3>
                      <p className="text-base">
                        {userInfo?.Gender || "Not specified"}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted/30 p-4 rounded-lg flex flex-col items-center justify-center">
                    <Ruler className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Height
                    </h3>
                    <p className="text-xl font-semibold">
                      {userInfo?.Height || "N/A"} cm
                    </p>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg flex flex-col items-center justify-center">
                    <Weight className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Weight
                    </h3>
                    <p className="text-xl font-semibold">
                      {userInfo?.Weight || "N/A"} kg
                    </p>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg flex flex-col items-center justify-center">
                    <Activity className="h-6 w-6 text-primary mb-2" />
                    <h3 className="text-sm font-medium text-muted-foreground">
                      BMI
                    </h3>
                    <p className="text-xl font-semibold">
                      {userInfo?.Height && userInfo?.Weight
                        ? (
                            userInfo.Weight /
                            (userInfo.Height / 100) ** 2
                          ).toFixed(1)
                        : "N/A"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fitness" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  Fitness Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-base font-medium mb-3">Fitness Goals</h3>
                  {clientInfo?.FitnessGoals?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {clientInfo.FitnessGoals.map((goal) => (
                        <Badge
                          key={goal}
                          variant="secondary"
                          className="px-3 py-1"
                        >
                          {goal
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      No fitness goals set
                    </p>
                  )}
                </div>

                <Separator />

                <div>
                  <h3 className="text-base font-medium mb-3">
                    Preferred Workout Types
                  </h3>
                  {clientInfo?.PreferredWorkoutTypes?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {clientInfo.PreferredWorkoutTypes.map((type) => (
                        <Badge
                          key={type}
                          variant="outline"
                          className="px-3 py-1"
                        >
                          {type
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      No workout preferences set
                    </p>
                  )}
                </div>

                <Separator />

                <div>
                  <h3 className="text-base font-medium mb-3">Fitness Level</h3>
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Beginner</span>
                      <span className="text-sm">Intermediate</span>
                      <span className="text-sm">Advanced</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full mt-2 relative">
                      <div
                        className="absolute h-4 w-4 bg-primary rounded-full top-1/2 -translate-y-1/2"
                        style={{
                          left:
                            userInfo?.FitnessLevel === "beginner"
                              ? "0%"
                              : userInfo?.FitnessLevel === "intermediate"
                              ? "50%"
                              : userInfo?.FitnessLevel === "advanced"
                              ? "100%"
                              : "0%",
                          transform: "translateX(-50%) translateY(-50%)",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-primary" />
                  Nutrition Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-base font-medium mb-3">
                    Dietary Preferences
                  </h3>
                  {clientInfo?.DietaryPreferences?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {clientInfo.DietaryPreferences.map((pref) => (
                        <Badge
                          key={pref}
                          variant="secondary"
                          className="px-3 py-1"
                        >
                          {pref
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      No dietary preferences set
                    </p>
                  )}
                </div>

                <Separator />

                <div>
                  <h3 className="text-base font-medium mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    Dietary Restrictions
                  </h3>
                  {clientInfo?.Restrictions?.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {clientInfo.Restrictions.map((restriction) => (
                        <Badge
                          key={restriction}
                          variant="destructive"
                          className="px-3 py-1 bg-destructive/20 text-destructive hover:bg-destructive/30"
                        >
                          {restriction
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      No dietary restrictions set
                    </p>
                  )}
                </div>

                <Separator />

                <div className="bg-muted/30 p-4 rounded-lg">
                  <h3 className="text-base font-medium mb-2">
                    Nutrition Summary
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {clientInfo?.DietaryPreferences?.includes("vegan")
                      ? "Following a vegan diet"
                      : clientInfo?.DietaryPreferences?.includes("vegetarian")
                      ? "Following a vegetarian diet"
                      : "No specific diet plan"}
                    {clientInfo?.DietaryPreferences?.includes("low-carb") &&
                      " with low carbohydrate intake"}
                    {clientInfo?.DietaryPreferences?.includes("high-protein") &&
                      " with high protein intake"}
                    .
                  </p>
                  {clientInfo?.Restrictions?.length > 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Avoids:{" "}
                      {clientInfo.Restrictions.map((r) =>
                        r
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")
                      ).join(", ")}
                      .
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
