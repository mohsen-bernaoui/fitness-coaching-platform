import { CheckIcon } from "lucide-react";

interface SignupStepperProps {
  steps: string[];
  currentStep: number;
}

export default function SignupStepper({
  steps,
  currentStep,
}: SignupStepperProps) {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-gray-200" />
      </div>
      <ul className="relative flex justify-between">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center">
            <div
              className={`relative flex h-8 w-8 items-center justify-center rounded-full ${
                index < currentStep
                  ? "bg-primary text-primary-foreground"
                  : index === currentStep
                  ? "bg-primary text-primary-foreground"
                  : "bg-gray-100"
              }`}
            >
              {index < currentStep ? (
                <CheckIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>
            <span className="ml-2 text-sm font-medium hidden sm:block">
              {step}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
