import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PersonalInfoForm from "./personal-info-form";
import FitnessGoalsForm from "./fitness-goals-form";
import WorkoutPreferencesForm from "./workout-preferences-form";
import DietaryRestrictionsForm from "./dietary-restrictions-form";
import { useClientProfileQuery } from "@/Hooks/Service/Client/Use-Profile";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileSection() {
  const [activeTab, setActiveTab] = useState("personal");
  const { data: profileData, isLoading } = useClientProfileQuery();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  return (
    <div>
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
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
    </div>
  );
}
