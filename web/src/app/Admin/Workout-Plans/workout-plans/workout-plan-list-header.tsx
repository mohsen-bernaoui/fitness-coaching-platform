export const WorkoutPlanListHeader = () => {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Workout Plans</h1>
        <p className="text-muted-foreground">
          Create and manage workout plans for your clients.
        </p>
      </div>
    </div>
  );
};
