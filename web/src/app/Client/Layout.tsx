import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import WorkoutPlansSection from "./WorkoutPlans/workout-plans-section";
import MealPlansSection from "./MealPlans/meal-plans-section";
import ProgressTrackingSection from "./Progress/progress-tracking-section";
import ProfileSection from "./Profile/profile-section";

export default function ClientDashboard() {
  return (
    <div className="container mx-auto py-6 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Client Dashboard</h1>

      <Tabs defaultValue="workout" className="space-y-4">
        <TabsList className="grid grid-cols-4 md:w-[600px]">
          <TabsTrigger value="workout">Workout Plans</TabsTrigger>
          <TabsTrigger value="meal">Meal Plans</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="workout">
          <Card>
            <CardHeader>
              <CardTitle>Workout Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <WorkoutPlansSection />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meal">
          <Card>
            <CardHeader>
              <CardTitle>Meal Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <MealPlansSection />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="progress">
          <Card>
            <CardHeader>
              <CardTitle>Progress Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressTrackingSection />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Management</CardTitle>
            </CardHeader>
            <CardContent>
              <ProfileSection />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
