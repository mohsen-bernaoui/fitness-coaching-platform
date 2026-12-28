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
import { useClientOptions } from "./components/use-client-options";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function TrainerDashboard() {
  const [selectedClientId, setSelectedClientId] = useState("");
  const { clients, isLoading: isClientsLoading } = useClientOptions();

  const { data: progressData, isLoading: isProgressLoading } =
    useClientProgress(selectedClientId);

  const { data: analyticsData, isLoading: isAnalyticsLoading } =
    useProgressAnalytics(selectedClientId);

  const isLoading = isProgressLoading || isAnalyticsLoading;
  const hasSelectedClient = !!selectedClientId;

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Client Progress Tracking</h1>

      <ClientSelector
        onClientSelected={setSelectedClientId}
        selectedClientId={selectedClientId}
      />

      {!hasSelectedClient && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold">Whose progress do you want to see?</h2>
          {isClientsLoading ? (
            <p className="mt-2 text-muted-foreground">Loading clients...</p>
          ) : clients.length === 0 ? (
            <p className="mt-2 text-muted-foreground">
              You have no clients yet. <Link to="/Trainer/Clients" className="text-primary underline">Add one on the Clients page.</Link>
            </p>
          ) : (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {clients.map((client) => (
                <li key={client._id}>
                  <Button variant="outline" className="h-auto w-full justify-start py-3" onClick={() => setSelectedClientId(client._id)}>
                    {client.name}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {hasSelectedClient && isLoading && (
        <div className="flex items-center justify-center h-[60vh]">
          <p className="text-xl text-muted-foreground">
            Loading client data...
          </p>
        </div>
      )}

      {hasSelectedClient && !isLoading && (!analyticsData || !progressData?.ClientUserInfo) && (
        <p role="alert" className="mt-6 text-destructive">
          Could not load this client's progress. Reload the page to try again.
        </p>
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
                <div className="rounded-lg border bg-card p-4">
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
