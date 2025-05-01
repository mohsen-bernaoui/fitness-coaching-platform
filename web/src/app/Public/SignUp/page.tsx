import { useState } from "react";
import { useSignUp } from "@/Hooks/Service/Commen/Use-Auth";
import SignupStepper from "./Components/signup-stepper";
import AccountStep from "./Components/account-step";
import PersonalInfoStep from "./Components/personal-info-step";
import RoleSelectionStep from "./Components/role-selection-step";
import RoleInfoStep from "./Components/role-info-step";
import ReviewStep from "./Components/review-step";
import { Card, CardContent } from "@/components/ui/card";
import { UserRole } from "@/Types/User/User";

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: UserRole.CLIENT,
    userInformation: {
      FirstName: "",
      LastName: "",
      PhoneNumber: "",
      Dateofbirth: new Date(),
      Gender: "Male" as "Male" | "Female",
      Address: {
        Country: "",
        State: "",
        City: "",
        ZipCode: "",
        Street: "",
      },
      Height: 170,
      Weight: 70,
      FitnessLevel: "beginner" as "beginner" | "intermediate" | "advanced",
      HealthConditions: [],
      Goals: [],
    },
    roleInformation: {
      // Initialize with client role information by default
      FitnessGoals: [],
      PreferredWorkoutTypes: [],
      DietaryPreferences: [],
      Restrictions: [],
    },
  });

  const { mutate: signUp, isLoading } = useSignUp();

  const steps = [
    { name: "Account", component: AccountStep },
    { name: "Personal Info", component: PersonalInfoStep },
    { name: "Role", component: RoleSelectionStep },
    { name: "Role Details", component: RoleInfoStep },
    { name: "Review", component: ReviewStep },
  ];

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    console.log(
      "🚀 ~ handleSubmit ~ formData.roleInformation:",
      formData.roleInformation
    );

    signUp({
      email: formData.email,
      password: formData.password,
      role: formData.role,
      userInformation: formData.userInformation,
      roleInformation: formData.roleInformation,
    });
  };

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="flex  items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <Card className="border-none shadow-lg">
          <CardContent className="p-6">
            <SignupStepper
              steps={steps.map((s) => s.name)}
              currentStep={currentStep}
            />

            <div className="mt-8">
              <CurrentStepComponent
                formData={formData}
                updateFormData={updateFormData}
                onNext={handleNext}
                onBack={handleBack}
                onSubmit={handleSubmit}
                isLastStep={currentStep === steps.length - 1}
                isFirstStep={currentStep === 0}
                isLoading={isLoading}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
