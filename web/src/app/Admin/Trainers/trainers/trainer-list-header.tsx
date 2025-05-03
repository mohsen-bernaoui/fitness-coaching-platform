export const TrainerListHeader = () => {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Trainers</h1>
        <p className="text-muted-foreground">
          Manage and view all trainers in the system.
        </p>
      </div>
    </div>
  );
};
