import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserRole } from "@/Types/User/User";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

interface ReviewStepProps {
  formData: any;
  updateFormData: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  isLoading: boolean;
}

export default function ReviewStep({
  formData,
  onBack,
  onSubmit,
  isLoading,
}: ReviewStepProps) {
  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-0">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Review Your Information</h2>
            <p className="text-muted-foreground">
              Please review your information before submitting
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-lg font-medium">Account Information</h3>
              <Separator />
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Email</div>
                <div>{formData.email}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Role</div>
                <div>{formData.role}</div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-medium">Personal Information</h3>
              <Separator />
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Name</div>
                <div>
                  {formData.userInformation.FirstName}{" "}
                  {formData.userInformation.LastName}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Phone Number</div>
                <div>{formData.userInformation.PhoneNumber}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Date of Birth</div>
                <div>{format(formData.userInformation.Dateofbirth, "PPP")}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Gender</div>
                <div>{formData.userInformation.Gender}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Fitness Level</div>
                <div className="capitalize">
                  {formData.userInformation.FitnessLevel}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Height</div>
                <div>{formData.userInformation.Height} cm</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Weight</div>
                <div>{formData.userInformation.Weight} kg</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-muted-foreground">Address</div>
                <div>
                  {formData.userInformation.Address.Street},{" "}
                  {formData.userInformation.Address.City},{" "}
                  {formData.userInformation.Address.State},{" "}
                  {formData.userInformation.Address.Country},{" "}
                  {formData.userInformation.Address.ZipCode}
                </div>
              </div>
            </div>

            {formData.role === UserRole.CLIENT && (
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Client Information</h3>
                <Separator />
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">Fitness Goals</div>
                  <div>
                    {formData.roleInformation.FitnessGoals.join(", ") || "None"}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">
                    Preferred Workout Types
                  </div>
                  <div>
                    {formData.roleInformation.PreferredWorkoutTypes.join(
                      ", "
                    ) || "None"}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">
                    Dietary Preferences
                  </div>
                  <div>
                    {formData.roleInformation.DietaryPreferences.join(", ") ||
                      "None"}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">Restrictions</div>
                  <div>
                    {formData.roleInformation.Restrictions.join(", ") || "None"}
                  </div>
                </div>
              </div>
            )}

            {formData.role === UserRole.TRAINER && (
              <div className="space-y-3">
                <h3 className="text-lg font-medium">Trainer Information</h3>
                <Separator />
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">Specialty</div>
                  <div>{formData.roleInformation.Specialty}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">Certifications</div>
                  <div>
                    {formData.roleInformation.Certifications.join(", ") ||
                      "None"}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">Experience</div>
                  <div>{formData.roleInformation.ExperienceYears} years</div>
                </div>
                {formData.roleInformation.Bio && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-muted-foreground">Bio</div>
                    <div>{formData.roleInformation.Bio}</div>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-muted-foreground">
                    Available For Hire
                  </div>
                  <div>
                    {formData.roleInformation.AvailableForHire ? "Yes" : "No"}
                  </div>
                </div>
                {Object.entries(
                  formData.roleInformation.SocialMediaLinks || {}
                ).some(([_, value]) => value) && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-muted-foreground">Social Media</div>
                    <div className="space-y-1">
                      {formData.roleInformation.SocialMediaLinks?.instagram && (
                        <div>
                          Instagram:{" "}
                          {formData.roleInformation.SocialMediaLinks.instagram}
                        </div>
                      )}
                      {formData.roleInformation.SocialMediaLinks?.youtube && (
                        <div>
                          YouTube:{" "}
                          {formData.roleInformation.SocialMediaLinks.youtube}
                        </div>
                      )}
                      {formData.roleInformation.SocialMediaLinks?.facebook && (
                        <div>
                          Facebook:{" "}
                          {formData.roleInformation.SocialMediaLinks.facebook}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={onBack} disabled={isLoading}>
              Back
            </Button>
            <Button onClick={onSubmit} disabled={isLoading}>
              {isLoading ? "Submitting..." : "Complete Signup"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
