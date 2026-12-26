import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface WorkoutPlanExercisesTabProps {
  exercises: any[]
}

export const WorkoutPlanExercisesTab: React.FC<WorkoutPlanExercisesTabProps> = ({ exercises }) => {
  if (!exercises || exercises.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Exercises</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This workout plan doesn't have any exercises yet.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Accordion type="multiple" className="w-full">
        {exercises.map((exercise, index) => (
          <AccordionItem key={index} value={`exercise-${index}`} className="border rounded-lg mb-4 overflow-hidden">
            <AccordionTrigger className="px-4 py-2 hover:no-underline hover:bg-muted/50 [&[data-state=open]>svg]:rotate-180">
              <div className="flex items-center gap-3 w-full">
                <div className="h-10 w-10 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-medium">{exercise.Name}</h3>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {exercise.Sets && exercise.Reps && (
                      <Badge variant="outline" className="text-xs">
                        {exercise.Sets} sets × {exercise.Reps} reps
                      </Badge>
                    )}
                    {exercise.Duration && (
                      <Badge variant="outline" className="text-xs">
                        {exercise.Duration} seconds
                      </Badge>
                    )}
                    {exercise.RestPeriod && (
                      <Badge variant="outline" className="text-xs">
                        {exercise.RestPeriod}s rest
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 pt-0">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  {exercise.Description && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium mb-1">Description</h4>
                      <p className="text-sm text-muted-foreground">{exercise.Description}</p>
                    </div>
                  )}

                  {exercise.MuscleGroups && exercise.MuscleGroups.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-medium mb-1">Muscle Groups</h4>
                      <div className="flex flex-wrap gap-1">
                        {exercise.MuscleGroups.map((group: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {group}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-4">
                  {exercise.ImageUrl && (
                    <div className="rounded-md overflow-hidden border">
                      <img
                        src={exercise.ImageUrl || "/placeholder.svg"}
                        alt={exercise.Name}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}

                  {exercise.VideoUrl && (
                    <Button variant="outline" className="flex items-center gap-2" asChild>
                      <a href={exercise.VideoUrl} target="_blank" rel="noopener noreferrer">
                        <Play className="h-4 w-4" />
                        Watch Demonstration
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
