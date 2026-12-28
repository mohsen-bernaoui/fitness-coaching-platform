import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/Types/User/User";
import { Dumbbell, User } from "lucide-react";

interface RoleSelectionStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  isLoading: boolean;
}

export default function RoleSelectionStep({
  formData,
  updateFormData,
  onNext,
  onBack,
  isLoading,
}: RoleSelectionStepProps) {
  const handleRoleChange = (role: UserRole) => {
    // Initialize role-specific information based on selected role
    let roleInformation = {};

    if (role === UserRole.CLIENT) {
      roleInformation = {
        FitnessGoals: [],
        PreferredWorkoutTypes: [],
        DietaryPreferences: [],
        Restrictions: [],
      };
    } else if (role === UserRole.TRAINER) {
      roleInformation = {
        Specialty: "",
        Certifications: [],
        Bio: "",
        ExperienceYears: 0,
        AvailableForHire: true,
        SocialMediaLinks: {},
      };
    }

    updateFormData({
      role,
      roleInformation,
    });
  };

  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-0">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold">Choose Your Role</h1>
            <p className="text-muted-foreground">
              Select how you want to use our platform
            </p>
          </div>

          <RadioGroup
            value={formData.role}
            onValueChange={(value) => handleRoleChange(value as UserRole)}
            className="grid gap-4 pt-2"
          >
            <div>
              <RadioGroupItem
                value={UserRole.CLIENT}
                id="client"
                className="peer sr-only"
              />
              <Label
                htmlFor="client"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <User className="mb-3 h-6 w-6" />
                <div className="space-y-1 text-center">
                  <p className="text-lg font-medium leading-none">Client</p>
                  <p className="text-sm text-muted-foreground">
                    Join as a client looking for fitness guidance
                  </p>
                </div>
              </Label>
            </div>

            <div>
              <RadioGroupItem
                value={UserRole.TRAINER}
                id="trainer"
                className="peer sr-only"
              />
              <Label
                htmlFor="trainer"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <Dumbbell className="mb-3 h-6 w-6" />
                <div className="space-y-1 text-center">
                  <p className="text-lg font-medium leading-none">Trainer</p>
                  <p className="text-sm text-muted-foreground">
                    Join as a fitness trainer to help clients
                  </p>
                </div>
              </Label>
            </div>
          </RadioGroup>

          <div className="flex justify-between">
            <Button variant="outline" onClick={onBack} disabled={isLoading}>
              Back
            </Button>
            <Button onClick={onNext} disabled={isLoading}>
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
