import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface ClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: any; // Using any for now, but you should create a proper type
  clientInfo: any;
}

export function ClientModal({
  isOpen,
  onClose,
  client,
  clientInfo,
}: ClientModalProps) {
  if (!client || !clientInfo) return null;

  // Format date of birth if available
  const formattedDOB = clientInfo.Dateofbirth
    ? format(new Date(clientInfo.Dateofbirth), "MMMM dd, yyyy")
    : "Not provided";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[100vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {clientInfo.FirstName} {clientInfo.LastName}
          </DialogTitle>
          <DialogDescription>Client profile and information</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gender</span>
                <span>{clientInfo.Gender ?? "Not specified"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date of Birth</span>
                <span>{formattedDOB}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone</span>
                <span>{clientInfo.PhoneNumber ?? "Not provided"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fitness Level</span>
                <span className="capitalize">
                  {clientInfo.FitnessLevel ?? "Not specified"}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-semibold pt-2">Physical Attributes</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height</span>
                <span>
                  {clientInfo.Height
                    ? `${clientInfo.Height} cm`
                    : "Not provided"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight</span>
                <span>
                  {clientInfo.Weight
                    ? `${clientInfo.Weight} kg`
                    : "Not provided"}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-semibold pt-2">Address</h3>
            {clientInfo.Address ? (
              <div className="space-y-1">
                <p>{clientInfo.Address.Street ?? ""}</p>
                <p>
                  {clientInfo.Address.City ?? ""}
                  {clientInfo.Address.City && clientInfo.Address.State
                    ? ", "
                    : ""}
                  {clientInfo.Address.State ?? ""}
                </p>
                <p>{clientInfo.Address.ZipCode ?? ""}</p>
                <p>{clientInfo.Address.Country ?? ""}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">No address provided</p>
            )}
          </div>

          {/* Fitness Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Fitness Goals</h3>
            {client.FitnessGoals && client.FitnessGoals.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {client.FitnessGoals.map((goal: string, index: number) => (
                  <Badge key={index} variant="secondary" className="capitalize">
                    {goal.replace(/-/g, " ")}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No fitness goals specified
              </p>
            )}

            <h3 className="text-lg font-semibold pt-2">
              Preferred Workout Types
            </h3>
            {client.PreferredWorkoutTypes &&
            client.PreferredWorkoutTypes.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {client.PreferredWorkoutTypes.map(
                  (type: string, index: number) => (
                    <Badge key={index} variant="outline" className="capitalize">
                      {type.replace(/-/g, " ")}
                    </Badge>
                  )
                )}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No preferred workout types specified
              </p>
            )}

            <h3 className="text-lg font-semibold pt-2">Dietary Information</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium">Preferences</h4>
                {client.DietaryPreferences &&
                client.DietaryPreferences.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {client.DietaryPreferences.map(
                      (pref: string, index: number) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="capitalize"
                        >
                          {pref.replace(/-/g, " ")}
                        </Badge>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    No dietary preferences specified
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-medium">Restrictions</h4>
                {client.Restrictions && client.Restrictions.length > 0 ? (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {client.Restrictions.map(
                      (restriction: string, index: number) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="capitalize text-red-500 border-red-200 bg-red-50"
                        >
                          {restriction.replace(/-/g, " ")}
                        </Badge>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    No dietary restrictions specified
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
