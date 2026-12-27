import WorkoutPlansSection from "../Client/WorkoutPlans/workout-plans-section";
import MealPlansSection from "../Client/MealPlans/meal-plans-section";
import ProgressTrackingSection from "../Client/Progress/progress-tracking-section";
import ClientProfilePage from "../Client/Profile/client-profile-page";
import CheckInPage from "../Client/CheckIn/check-in-page";

const Client = [
  {
    path: "Workout-Plans",
    element: <WorkoutPlansSection />,
  },
  {
    path: "Meal-Plans",
    element: <MealPlansSection />,
  },
  { path: "Progress", element: <ProgressTrackingSection /> },
  { path: "Check-In", element: <CheckInPage /> },
  {
    path: "Profile",
    element: <ClientProfilePage />,
  },
];
export default Client;
