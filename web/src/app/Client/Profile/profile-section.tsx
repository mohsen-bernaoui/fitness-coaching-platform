

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PersonalInfoForm from "./personal-info-form";
import FitnessGoalsForm from "./fitness-goals-form";
import WorkoutPreferencesForm from "./workout-preferences-form";
import DietaryRestrictionsForm from "./dietary-restrictions-form";

export default function ProfileSection() {
  const [activeTab, setActiveTab] = useState("personal");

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
          <PersonalInfoForm />
        </TabsContent>

        <TabsContent value="goals">
          <FitnessGoalsForm />
        </TabsContent>

        <TabsContent value="workout">
          <WorkoutPreferencesForm />
        </TabsContent>

        <TabsContent value="dietary">
          <DietaryRestrictionsForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
