import { Dashboard } from "../Admin/Dashboard/dashboard";
import { ClientsPage } from "../Admin/Clients/clients";
import { MealPlansPage } from "../Admin/Meal-Plans/meal-plans";
import { TrainersPage } from "../Admin/Trainers/trainers";
import { WorkoutPlansPage } from "../Admin/Workout-Plans/workout-plans";
import { ProgressTrackingPage } from "../Admin/Progress-Tracking/progress-tracking-page";
const Admin = [
  {
    path: "Dashboard",
    element: <Dashboard />,
  },
  {
    path: "Clients",
    element: <ClientsPage />,
  },
  {
    path: "Trainers",
    element: <TrainersPage />,
  },
  {
    path: "Workout-Plans",
    element: <WorkoutPlansPage />,
  },
  {
    path: "Meal-Plans",
    element: <MealPlansPage />,
  },
  {
    path: "Progress-Tracking",
    element: <ProgressTrackingPage />,
  },

];
export default Admin;
