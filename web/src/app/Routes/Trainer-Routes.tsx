import ClientsPage from "../Trainer/Clients/page";
import AddClientsPage from "../Trainer/Clients/Clients/add-clients-page";
// Profile
import ProfilePage from "../Trainer/Profile/page";
import EditProfilePage from "../Trainer/Profile/Profile Form/page";

// Meal Plans
import MealPlansPage from "../Trainer/MealPlans/page";
import CreateMealPlan from "../Trainer/MealPlans/Meals/create-meal-plan";
import EditMealPlan from "../Trainer/MealPlans/Meals/edit-meal-plan";
import ViewMealPlan from "../Trainer/MealPlans/Meals/view-meal-plan";
// Workout Plans
import WorkoutPlansPage from "../Trainer/WorkoutPlans/page";
import { CreateWorkoutPlan } from "../Trainer/WorkoutPlans/WorkoutPlans/create-workout-plan";
import { ViewWorkoutPlan } from "../Trainer/WorkoutPlans/WorkoutPlans/view-workout-plan";
import { EditWorkoutPlan } from "../Trainer/WorkoutPlans/WorkoutPlans/edit-workout-plan";

// Progress Tracking
import ProgressTrackingPage from "../Trainer/ProgressTracking/page";
import CheckInsPage from "../Trainer/CheckIns/check-ins-page";

const TrainerRoutes = [
  // Clients
  {
    path: "Clients",
    element: <ClientsPage />,
  },
  {
    path: "Clients/AddClient",
    element: <AddClientsPage />,
  },

  // Meal Plans
  {
    path: "Meal-Plans",
    element: <MealPlansPage />,
  },
  {
    path: "Meal-Plans/Create",
    element: <CreateMealPlan />,
  },
  {
    path: "Meal-Plans/Edit/:mealPlanId",
    element: <EditMealPlan />,
  },
  {
    path: "Meal-Plans/View/:mealPlanId",
    element: <ViewMealPlan />,
  },

  // Workout Plans
  {
    path: "Workout-Plans",
    element: <WorkoutPlansPage />,
  },
  {
    path: "Workout-Plans/Create",
    element: <CreateWorkoutPlan />,
  },
  {
    path: "Workout-Plans/View/:planId",
    element: <ViewWorkoutPlan />,
  },
  {
    path: "Workout-Plans/Edit/:planId",
    element: <EditWorkoutPlan />,
  },

  { path: "Check-Ins", element: <CheckInsPage /> },

  // Profile
  {
    path: "Profile",
    element: <ProfilePage />,
  },
  {
    path: "Edit-Profile",
    element: <EditProfilePage />,
  },

  // Progress Tracking
  {
    path: "Progress-Tracking",
    element: <ProgressTrackingPage />,
  },
];

export default TrainerRoutes;
