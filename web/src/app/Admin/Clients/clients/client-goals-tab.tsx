import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Dumbbell, Utensils, AlertCircle } from "lucide-react"

interface ClientGoalsTabProps {
  client: any
}

export const ClientGoalsTab: React.FC<ClientGoalsTabProps> = ({ client }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Target className="h-5 w-5" />
          <CardTitle>Fitness Goals</CardTitle>
        </CardHeader>
        <CardContent>
          {client.FitnessGoals && client.FitnessGoals.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {client.FitnessGoals.map((goal: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {goal}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No fitness goals specified.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Dumbbell className="h-5 w-5" />
          <CardTitle>Preferred Workout Types</CardTitle>
        </CardHeader>
        <CardContent>
          {client.PreferredWorkoutTypes && client.PreferredWorkoutTypes.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {client.PreferredWorkoutTypes.map((type: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {type}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No preferred workout types specified.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Utensils className="h-5 w-5" />
          <CardTitle>Dietary Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          {client.DietaryPreferences && client.DietaryPreferences.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {client.DietaryPreferences.map((preference: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {preference}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No dietary preferences specified.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <AlertCircle className="h-5 w-5" />
          <CardTitle>Restrictions</CardTitle>
        </CardHeader>
        <CardContent>
          {client.Restrictions && client.Restrictions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {client.Restrictions.map((restriction: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {restriction}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No restrictions specified.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
