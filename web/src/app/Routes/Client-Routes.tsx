import WorkoutPlansSection from "../Client/WorkoutPlans/workout-plans-section";
import MealPlansSection from "../Client/MealPlans/meal-plans-section";
import ProgressTrackingSection from "../Client/Progress/progress-tracking-section";
import ProfileSection from "../Client/Profile/profile-section";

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
  {
    path: "Profile",
    element: <ProfileSection />,
  },
];
export default Client;
