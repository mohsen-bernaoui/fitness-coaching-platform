import { WorkoutPlansList } from "./workout-plans-list";

interface RecentWorkoutPlansProps {
  limit?: number;
}

export function RecentWorkoutPlans({ limit = 3 }: RecentWorkoutPlansProps) {
  return <WorkoutPlansList limit={limit} />;
}
