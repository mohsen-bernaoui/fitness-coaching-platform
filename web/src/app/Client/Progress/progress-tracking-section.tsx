

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useClientProgress } from "@/Hooks/Service/Client/Use-ClientProgress";
import BodyMetricsForm from "./body-metrics-form";
import WorkoutProgressForm from "./workout-progress-form";
import NutritionProgressForm from "./nutrition-progress-form";
import ProgressData from "./progress-data";

export default function ProgressTrackingSection() {
  const [activeTab, setActiveTab] = useState("view");
  const { getProgressData } = useClientProgress();

  return (
    <div>
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList>
          <TabsTrigger value="view">View Progress</TabsTrigger>
          <TabsTrigger value="body">Log Body Metrics</TabsTrigger>
          <TabsTrigger value="workout">Log Workout</TabsTrigger>
          <TabsTrigger value="nutrition">Log Nutrition</TabsTrigger>
        </TabsList>

        <TabsContent value="view">
          <ProgressData
            progressData={getProgressData.data?.ProgressTracking ?? []}
            isLoading={getProgressData.isLoading}
          />
        </TabsContent>

        <TabsContent value="body">
          <BodyMetricsForm />
        </TabsContent>

        <TabsContent value="workout">
          <WorkoutProgressForm />
        </TabsContent>

        <TabsContent value="nutrition">
          <NutritionProgressForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
