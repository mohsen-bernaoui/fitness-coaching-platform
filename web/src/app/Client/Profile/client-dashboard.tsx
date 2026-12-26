import { Link, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import WorkoutPlansSection from "/workout-plans-section";
import MealPlansSection from "./meal-plans-section";
import ProgressTrackingSection from "./progress-tracking-section";
import testingfakepaths from "./fakepath";

import ProfileSection from "./profile-section";
import { useClientProfileQuery } from "@/Hooks/Service/Client/Use-Profile";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  User,
  ChevronRight,
  Activity,
  Dumbbell,
  Utensils,
  LineChartIcon as ChartLine,
} from "lucide-react";
import { useSignOut } from "@/Hooks/Service/Commen/Use-Auth";
import { useToast } from "@/Hooks/UI/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState, useEffect } from "react";

export default function ClientDashboard() {
  const { data: profileData, isLoading } = useClientProfileQuery();
  const { toast } = useToast();
  const navigate = useNavigate();
  const signOut = useSignOut();
  const [activeTab, setActiveTab] = useState("workout");
  const [userName, setUserName] = useState("");
  const [greeting, setGreeting] = useState("");

  // Set greeting based on time of day
  useEffect(() => {
    const hours = new Date().getHours();
    let newGreeting = "";

    if (hours < 12) {
      newGreeting = "Good morning";
    } else if (hours < 18) {
      newGreeting = "Good afternoon";
    } else {
      newGreeting = "Good evening";
    }

    setGreeting(newGreeting);
  }, []);

  useEffect(() => {
    if (profileData?.UserInformation) {
      setUserName(`${profileData.UserInformation.FirstName}`);
    }
  }, [profileData]);

  const handleLogout = async () => {
    try {
      await signOut.mutateAsync();
      toast({
        title: "Logged out successfully",
        description: "See you next time!",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Enhanced Header with Avatar */}
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-4 md:px-8 shadow-sm">
        <div className="flex items-center gap-2">
          <Link
            to="/Client/Profile"
            className="text-xl font-bold bg-gradient-to-r from-blue-600 to-primary bg-clip-text text-transparent flex items-center"
          >
            <Activity className="h-5 w-5 mr-2 text-primary" />
            FitTrainer Pro
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/Client/Profile" className="flex items-center gap-3">
            <Avatar className="h-8 w-8 border border-muted">
              <AvatarImage src="/placeholder-avatar.jpg" alt={userName} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {userName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium">{userName}</p>
              <p className="text-xs text-muted-foreground">Client</p>
            </div>
          </Link>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="gap-2 text-muted-foreground hover:text-destructive transition-colors"
            size="sm"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </Button>
        </div>
      </header>

      {isLoading ? (
        <div className="flex items-center justify-center h-[50vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <main className="container mx-auto py-6 px-4 md:px-6 flex-1">
          {/* Welcome Card */}
          <Card className="mb-8 bg-gradient-to-r from-blue-500 to-primary text-white border-0 shadow-lg">
            <CardContent className="pt-6 pb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-1">
                    {greeting}, {userName}!
                  </h2>
                  <p className="opacity-90">
                    Ready to continue your fitness journey today?
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  <Button
                    variant="secondary"
                    className="bg-white text-primary hover:bg-blue-50"
                    onClick={() => setActiveTab("workout")}
                  >
                    Start Workout <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Your Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track progress and manage your fitness plans
            </p>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-gray-900 p-3 rounded-xl shadow-sm mb-6">
              <TabsList className="grid grid-cols-4 w-full bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                <TabsTrigger
                  value="workout"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary dark:data-[state=active]:bg-gray-700 rounded-md py-2 transition-all"
                >
                  <Dumbbell className="h-4 w-4 mr-2 hidden sm:inline" />
                  Workouts
                </TabsTrigger>
                <TabsTrigger
                  value="meal"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary dark:data-[state=active]:bg-gray-700 rounded-md py-2 transition-all"
                >
                  <Utensils className="h-4 w-4 mr-2 hidden sm:inline" />
                  Nutrition
                </TabsTrigger>
                <TabsTrigger
                  value="progress"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary dark:data-[state=active]:bg-gray-700 rounded-md py-2 transition-all"
                >
                  <ChartLine className="h-4 w-4 mr-2 hidden sm:inline" />
                  Progress
                </TabsTrigger>
                <TabsTrigger
                  value="profile"
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary dark:data-[state=active]:bg-gray-700 rounded-md py-2 transition-all"
                >
                  <User className="h-4 w-4 mr-2 hidden sm:inline" />
                  Profile
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="workout" className="animate-fade-in space-y-4">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b">
                  <CardTitle className="text-xl flex items-center">
                    <Dumbbell className="h-5 w-5 mr-2 text-primary" />
                    Workout Plans
                  </CardTitle>
                  <CardDescription>
                    Your personalized training programs
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <WorkoutPlansSection />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="meal" className="animate-fade-in space-y-4">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b">
                  <CardTitle className="text-xl flex items-center">
                    <Utensils className="h-5 w-5 mr-2 text-primary" />
                    Meal Plans
                  </CardTitle>
                  <CardDescription>
                    Your nutrition and diet recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <MealPlansSection />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="progress" className="animate-fade-in space-y-4">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b">
                  <CardTitle className="text-xl flex items-center">
                    <ChartLine className="h-5 w-5 mr-2 text-primary" />
                    Progress Tracking
                  </CardTitle>
                  <CardDescription>
                    Monitor your fitness achievements
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <ProgressTrackingSection />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="profile" className="animate-fade-in space-y-4">
              <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b">
                  <CardTitle className="text-xl flex items-center">
                    <User className="h-5 w-5 mr-2 text-primary" />
                    Profile Management
                  </CardTitle>
                  <CardDescription>
                    Update your personal information and preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <ProfileSection profileData={profileData} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      )}

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm py-4 px-6 border-t text-center text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} FitTrainer Pro. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
