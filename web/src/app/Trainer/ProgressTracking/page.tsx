import { useState } from "react";
import { ClientSelector } from "./components/client-selector";
import { ProgressOverview } from "./components/progress-overview";
import { WeightChart } from "./components/weight-chart";
import { BodyFatChart } from "./components/body-fat-chart";
import { WorkoutCompletionCard } from "./components/workout-completion-card";
import { NutritionAdherenceCard } from "./components/nutrition-adherence-card";
import { MoodDistributionChart } from "./components/mood-distribution-chart";
import { ProgressPhotos } from "./components/progress-photos";
import { BodyMeasurementsTable } from "./components/body-measurements-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useClientProgress,
  useProgressAnalytics,
} from "@/Hooks/Service/Trainer/Use-ClientProgress";
import { ClientInfoCard } from "./components/client-info-card";

export default function TrainerDashboard() {
  const [selectedClientId, setSelectedClientId] = useState("");

  const { data: progressData, isLoading: isProgressLoading } =
    useClientProgress(selectedClientId);

  const { data: analyticsData, isLoading: isAnalyticsLoading } =
    useProgressAnalytics(selectedClientId);

  const isLoading = isProgressLoading ?? isAnalyticsLoading;
  const hasSelectedClient = !!selectedClientId;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Client Progress Tracking</h1>

      <ClientSelector
        onClientSelected={setSelectedClientId}
        selectedClientId={selectedClientId}
      />

      {!hasSelectedClient && (
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-xl text-muted-foreground">
            Select a client to view their progress
          </p>
        </div>
      )}

      {hasSelectedClient && isLoading && (
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-xl text-muted-foreground">
            Loading client data...
          </p>
        </div>
      )}

      {hasSelectedClient &&
        !isLoading &&
        analyticsData &&
        progressData?.ClientUserInfo && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ClientInfoCard clientInfo={progressData.ClientUserInfo} />
              <div className="md:col-span-2">
                <ProgressOverview
                  latestProgress={progressData?.ProgressTracking[0]}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WeightChart data={analyticsData.Analytics.weightTrend} />
              <BodyFatChart data={analyticsData.Analytics.bodyFatTrend} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <WorkoutCompletionCard
                data={analyticsData.Analytics.workoutCompletion}
              />
              <NutritionAdherenceCard
                data={analyticsData.Analytics.nutritionAdherence}
              />
              <MoodDistributionChart
                data={analyticsData.Analytics.moodDistribution}
              />
            </div>

            <Tabs defaultValue="measurements" className="w-full">
              <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="measurements">Measurements</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="measurements">
                <BodyMeasurementsTable data={progressData?.ProgressTracking} />
              </TabsContent>
              <TabsContent value="photos">
                <ProgressPhotos photos={progressData?.ProgressTracking} />
              </TabsContent>
              <TabsContent value="notes">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                  {progressData?.ProgressTracking.map((entry, index) => (
                    <div
                      key={index}
                      className="mb-4 border-b pb-4 last:border-0"
                    >
                      <p className="text-sm text-muted-foreground">
                        {new Date(entry.Date).toLocaleDateString()}
                      </p>
                      <p>{entry.Notes || "No notes for this entry"}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
    </div>
  );
}
