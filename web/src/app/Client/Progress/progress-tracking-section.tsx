import { useSearchParams } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useClientProgress } from "@/Hooks/Service/Client/Use-ClientProgress";
import BodyMetricsForm from "./body-metrics-form";
import WorkoutProgressForm from "./workout-progress-form";
import NutritionProgressForm from "./nutrition-progress-form";
import ProgressData from "./progress-data";

const LOGS = {
  body: { label: "Log body metrics", Form: BodyMetricsForm },
  workout: { label: "Log workout", Form: WorkoutProgressForm },
  nutrition: { label: "Log nutrition", Form: NutritionProgressForm },
};

export default function ProgressTrackingSection() {
  // kept in the address, so the browser's Back button closes a form
  const [params, setParams] = useSearchParams();
  const log = LOGS[params.get("log") as keyof typeof LOGS];
  const { getProgressData } = useClientProgress();

  if (log)
    return (
      <div className="space-y-4">
        <Button variant="ghost" onClick={() => setParams({})}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to your progress
        </Button>
        <h1 className="sr-only">{log.label}</h1>
        <log.Form />
      </div>
    );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">Your Progress</h1>
        <div className="flex flex-wrap gap-2">
          {Object.entries(LOGS).map(([key, { label }]) => (
            <Button key={key} variant="outline" onClick={() => setParams({ log: key })}>
              <Plus className="mr-1 h-4 w-4" />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <ProgressData
        progressData={getProgressData.data?.ProgressTracking ?? []}
        isLoading={getProgressData.isLoading}
      />
    </div>
  );
}
