import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ClientInfoCardProps {
  clientInfo: {
    FirstName: string;
    LastName: string;
    Height: number;
    Weight: number;
    FitnessLevel: "beginner" | "intermediate" | "advanced";
    Gender?: string;
    Dateofbirth?: string;
    Address?: {
      Country: string;
      State: string;
      City: string;
      ZipCode: string;
      Street: string;
    };
  };
}

export function ClientInfoCard({ clientInfo }: ClientInfoCardProps) {
  if (!clientInfo) {
    return null;
  }

  const calculateAge = (dateOfBirth: string | undefined) => {
    if (!dateOfBirth) return "N/A";
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  const getFitnessLevelColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "intermediate":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "advanced":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {clientInfo.FirstName} {clientInfo.LastName}
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Badge
            className={getFitnessLevelColor(clientInfo.FitnessLevel)}
            variant="outline"
          >
            {clientInfo.FitnessLevel.charAt(0).toUpperCase() +
              clientInfo.FitnessLevel.slice(1)}
          </Badge>
          {clientInfo.Gender && <span>{clientInfo.Gender}</span>}
          {clientInfo.Dateofbirth && (
            <span>{calculateAge(clientInfo.Dateofbirth)} years</span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Height</p>
            <p className="font-medium">{clientInfo.Height} cm</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Starting Weight</p>
            <p className="font-medium">{clientInfo.Weight} kg</p>
          </div>
          {clientInfo.Address && (
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-medium">
                {clientInfo.Address.City}, {clientInfo.Address.Country}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
