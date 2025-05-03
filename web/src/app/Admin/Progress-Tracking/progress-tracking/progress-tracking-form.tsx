

import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useGetAllClients } from "@/Hooks/Service/Admin/useAdminClients";
import { useGetAllWorkoutPlans } from "@/Hooks/Service/Admin/useAdminWorkoutPlans";
import { useGetAllMealPlans } from "@/Hooks/Service/Admin/useAdminMealPlans";
import {
  useUpdateProgressTracking,
  useGetProgressTrackingById,
} from "@/Hooks/Service/Admin/useAdminProgressTracking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  Client: z.string().min(1, "Client is required"),
  Date: z.date(),
  Weight: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseFloat(val) : undefined)),
  BodyFatPercentage: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseFloat(val) : undefined)),
  BodyMeasurements: z.object({
    Chest: z
      .string()
      .optional()
      .transform((val) => (val ? Number.parseFloat(val) : undefined)),
    Waist: z
      .string()
      .optional()
      .transform((val) => (val ? Number.parseFloat(val) : undefined)),
    Hips: z
      .string()
      .optional()
      .transform((val) => (val ? Number.parseFloat(val) : undefined)),
    Arms: z
      .string()
      .optional()
      .transform((val) => (val ? Number.parseFloat(val) : undefined)),
    Thighs: z
      .string()
      .optional()
      .transform((val) => (val ? Number.parseFloat(val) : undefined)),
  }),
  WorkoutProgress: z
    .array(
      z.object({
        WorkoutPlan: z.string().optional(),
        CompletedExercises: z
          .array(
            z.object({
              ExerciseId: z.string().optional(),
              DateCompleted: z.date().optional(),
              SetsCompleted: z
                .string()
                .transform((val) => (val ? Number.parseInt(val) : 0)),
              RepsCompleted: z
                .string()
                .transform((val) => (val ? Number.parseInt(val) : 0)),
              WeightUsed: z
                .string()
                .transform((val) => (val ? Number.parseFloat(val) : 0)),
              Notes: z.string().optional(),
            })
          )
          .optional(),
      })
    )
    .optional(),
  NutritionProgress: z
    .array(
      z.object({
        MealPlan: z.string().optional(),
        DateLogged: z.date().optional(),
        MealsConsumed: z
          .array(
            z.object({
              MealId: z.string().optional(),
              Portion: z
                .string()
                .transform((val) => (val ? Number.parseFloat(val) : 1)),
            })
          )
          .optional(),
        WaterIntake: z
          .string()
          .optional()
          .transform((val) => (val ? Number.parseFloat(val) : undefined)),
        CaloriesConsumed: z
          .string()
          .optional()
          .transform((val) => (val ? Number.parseInt(val) : undefined)),
      })
    )
    .optional(),
  Notes: z.string().optional(),
  Mood: z.string().optional(),
  EnergyLevel: z
    .string()
    .optional()
    .transform((val) => (val ? Number.parseInt(val) : undefined)),
});

interface ProgressTrackingFormProps {
  trackingId?: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ProgressTrackingForm: React.FC<ProgressTrackingFormProps> = ({
  trackingId,
  onSuccess,
  onCancel,
}) => {
  const [activeTab, setActiveTab] = useState("basic");
  const { data: clientsData, isLoading: isLoadingClients } = useGetAllClients();
  const { data: workoutPlansData, isLoading: isLoadingWorkoutPlans } =
    useGetAllWorkoutPlans();
  const { data: mealPlansData, isLoading: isLoadingMealPlans } =
    useGetAllMealPlans();
  const { data: trackingData, isLoading: isLoadingTracking } =
    useGetProgressTrackingById(trackingId || "");
  const updateProgressTracking = useUpdateProgressTracking();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Client: "",
      Date: new Date(),
      Weight: "",
      BodyFatPercentage: "",
      BodyMeasurements: {
        Chest: "",
        Waist: "",
        Hips: "",
        Arms: "",
        Thighs: "",
      },
      WorkoutProgress: [
        {
          WorkoutPlan: "",
          CompletedExercises: [
            {
              ExerciseId: "",
              SetsCompleted: "0",
              RepsCompleted: "0",
              WeightUsed: "0",
              Notes: "",
            },
          ],
        },
      ],
      NutritionProgress: [
        {
          MealPlan: "",
          MealsConsumed: [
            {
              MealId: "",
              Portion: "1",
            },
          ],
          WaterIntake: "",
          CaloriesConsumed: "",
        },
      ],
      Notes: "",
      Mood: "",
      EnergyLevel: "",
    },
  });

  // Populate form when editing
  React.useEffect(() => {
    if (trackingId && trackingData?.ProgressTracking && !isLoadingTracking) {
      const tracking = trackingData.ProgressTracking;

      form.reset({
        Client: tracking.Client._id,
        Date: new Date(tracking.Date),
        Weight: tracking.Weight?.toString() || "",
        BodyFatPercentage: tracking.BodyFatPercentage?.toString() || "",
        BodyMeasurements: {
          Chest: tracking.BodyMeasurements?.Chest?.toString() || "",
          Waist: tracking.BodyMeasurements?.Waist?.toString() || "",
          Hips: tracking.BodyMeasurements?.Hips?.toString() || "",
          Arms: tracking.BodyMeasurements?.Arms?.toString() || "",
          Thighs: tracking.BodyMeasurements?.Thighs?.toString() || "",
        },
        WorkoutProgress:
          tracking.WorkoutProgress?.map((workout: any) => ({
            WorkoutPlan: workout.WorkoutPlan._id || workout.WorkoutPlan,
            CompletedExercises: workout.CompletedExercises?.map(
              (exercise: any) => ({
                ExerciseId: exercise.ExerciseId,
                DateCompleted: exercise.DateCompleted
                  ? new Date(exercise.DateCompleted)
                  : undefined,
                SetsCompleted: exercise.SetsCompleted?.toString() || "0",
                RepsCompleted: exercise.RepsCompleted?.toString() || "0",
                WeightUsed: exercise.WeightUsed?.toString() || "0",
                Notes: exercise.Notes || "",
              })
            ),
          })) || [],
        NutritionProgress:
          tracking.NutritionProgress?.map((nutrition: any) => ({
            MealPlan: nutrition.MealPlan._id || nutrition.MealPlan,
            DateLogged: nutrition.DateLogged
              ? new Date(nutrition.DateLogged)
              : undefined,
            MealsConsumed: nutrition.MealsConsumed?.map((meal: any) => ({
              MealId: meal.MealId,
              Portion: meal.Portion?.toString() || "1",
            })),
            WaterIntake: nutrition.WaterIntake?.toString() || "",
            CaloriesConsumed: nutrition.CaloriesConsumed?.toString() || "",
          })) || [],
        Notes: tracking.Notes || "",
        Mood: tracking.Mood || "",
        EnergyLevel: tracking.EnergyLevel?.toString() || "",
      });
    }
  }, [trackingId, trackingData, isLoadingTracking, form]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (trackingId) {
      updateProgressTracking.mutate(
        {
          trackingId,
          data: values,
        },
        {
          onSuccess: () => {
            onSuccess();
          },
        }
      );
    } else {
      // Handle create case (not implemented in this example)
      console.log("Create functionality not implemented", values);
      onSuccess();
    }
  };

  const isLoading =
    isLoadingClients ||
    isLoadingWorkoutPlans ||
    isLoadingMealPlans ||
    isLoadingTracking ||
    updateProgressTracking.isLoading;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="measurements">Measurements</TabsTrigger>
            <TabsTrigger value="workout">Workout</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 pt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="Client"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client</FormLabel>
                    <Select
                      disabled={isLoading}
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a client" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {clientsData?.Clients?.map((client: any) => (
                          <SelectItem key={client._id} value={client._id}>
                            {client.info?.FirstName} {client.info?.LastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="Weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kg)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="BodyFatPercentage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Body Fat Percentage (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="Mood"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mood</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select mood" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="neutral">Neutral</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                        <SelectItem value="terrible">Terrible</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="EnergyLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Energy Level (1-10)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="10"
                        placeholder="1-10"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="Notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Add any additional notes here..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </TabsContent>

          <TabsContent value="measurements" className="space-y-4 pt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="BodyMeasurements.Chest"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chest (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="BodyMeasurements.Waist"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Waist (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="BodyMeasurements.Hips"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hips (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="BodyMeasurements.Arms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Arms (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="BodyMeasurements.Thighs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thighs (cm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="0.0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </TabsContent>

          <TabsContent value="workout" className="space-y-4 pt-4">
            {/* Workout progress fields would go here */}
            <p className="text-sm text-muted-foreground">
              Workout tracking functionality is simplified in this form. In a
              complete implementation, you would be able to add multiple workout
              plans and exercises.
            </p>

            {form.watch("WorkoutProgress")?.map((_, index) => (
              <div key={index} className="space-y-4 rounded-lg border p-4">
                <FormField
                  control={form.control}
                  name={`WorkoutProgress.${index}.WorkoutPlan`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Workout Plan</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a workout plan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {workoutPlansData?.WorkoutPlans?.map((plan: any) => (
                            <SelectItem key={plan._id} value={plan._id}>
                              {plan.Title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Separator />

                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Exercise Completion</h4>
                  <p className="text-xs text-muted-foreground">
                    Enter summary information about completed exercises
                  </p>

                  <div className="grid gap-4 md:grid-cols-3">
                    <FormField
                      control={form.control}
                      name={`WorkoutProgress.${index}.CompletedExercises.0.SetsCompleted`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sets Completed</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`WorkoutProgress.${index}.CompletedExercises.0.RepsCompleted`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reps Completed</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`WorkoutProgress.${index}.CompletedExercises.0.WeightUsed`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Weight Used (kg)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              step="0.5"
                              min="0"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name={`WorkoutProgress.${index}.CompletedExercises.0.Notes`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Exercise Notes</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Notes about the exercise..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-4 pt-4">
            {/* Nutrition progress fields would go here */}
            <p className="text-sm text-muted-foreground">
              Nutrition tracking functionality is simplified in this form. In a
              complete implementation, you would be able to add multiple meal
              plans and detailed meal consumption.
            </p>

            {form.watch("NutritionProgress")?.map((_, index) => (
              <div key={index} className="space-y-4 rounded-lg border p-4">
                <FormField
                  control={form.control}
                  name={`NutritionProgress.${index}.MealPlan`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Meal Plan</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a meal plan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {mealPlansData?.MealPlans?.map((plan: any) => (
                            <SelectItem key={plan._id} value={plan._id}>
                              {plan.Title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name={`NutritionProgress.${index}.CaloriesConsumed`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Calories Consumed</FormLabel>
                        <FormControl>
                          <Input type="number" min="0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`NutritionProgress.${index}.WaterIntake`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Water Intake (ml)</FormLabel>
                        <FormControl>
                          <Input type="number" min="0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {trackingId ? "Update" : "Create"} Progress Entry
          </Button>
        </div>
      </form>
    </Form>
  );
};
