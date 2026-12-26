

import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/Hooks/UI/use-toast";

const formSchema = z.object({
  Specialty: z.string().min(2, {
    message: "Specialty must be at least 2 characters.",
  }),
  Certifications: z.string(),
  Bio: z.string().min(10, {
    message: "Bio must be at least 10 characters.",
  }),
  ExperienceYears: z.coerce.number().min(0, {
    message: "Experience years must be a positive number.",
  }),
  AvailableForHire: z.boolean().default(true),
});

type FormValues = z.infer<typeof formSchema>;

interface TrainerProfileFormProps {
  trainerData: any;
  updateProfile: any;
}

export function TrainerProfileForm({
  trainerData,
  updateProfile,
}: TrainerProfileFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Specialty: trainerData?.Specialty || "",
      Certifications: trainerData?.Certifications?.join(", ") || "",
      Bio: trainerData?.Bio || "",
      ExperienceYears: trainerData?.ExperienceYears || 0,
      AvailableForHire: trainerData?.AvailableForHire || true,
    },
  });

  // Update form values when trainerData changes
  useEffect(() => {
    if (trainerData) {
      form.reset({
        Specialty: trainerData.Specialty || "",
        Certifications: trainerData.Certifications?.join(", ") || "",
        Bio: trainerData.Bio || "",
        ExperienceYears: trainerData.ExperienceYears || 0,
        AvailableForHire: trainerData.AvailableForHire,
      });
    }
  }, [trainerData, form]);

  function onSubmit(values: FormValues) {
    setIsSubmitting(true);

    // Convert comma-separated certifications string to array
    const certifications = values.Certifications
      ? values.Certifications.split(",").map((cert) => cert.trim())
      : [];

    updateProfile.mutate(
      {
        Specialty: values.Specialty,
        Certifications: certifications,
        Bio: values.Bio,
        ExperienceYears: values.ExperienceYears,
        AvailableForHire: values.AvailableForHire,
      },
      {
        onSuccess: () => {
          toast({
            title: "Profile updated",
            description:
              "Your professional information has been updated successfully.",
          });
          setIsSubmitting(false);
        },
        onError: (error) => {
          toast({
            title: "Error",
            description: "Failed to update profile. Please try again.",
            variant: "destructive",
          });
          setIsSubmitting(false);
        },
      }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="Specialty"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Specialty</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g. Weight Loss, Strength Training"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Your main area of expertise</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="ExperienceYears"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Years of Experience</FormLabel>
                <FormControl>
                  <Input type="number" min="0" {...field} />
                </FormControl>
                <FormDescription>
                  How many years you've been training
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="Certifications"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Certifications</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g. NASM CPT, ACE, ISSA (comma separated)"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                List your certifications, separated by commas
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="Bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell clients about yourself, your approach, and your training philosophy"
                  className="min-h-32"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                This will be displayed on your public profile
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="AvailableForHire"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">
                  Available for New Clients
                </FormLabel>
                <FormDescription>
                  Toggle this off if you're not accepting new clients
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting || updateProfile.isLoading}
        >
          {isSubmitting || updateProfile.isLoading
            ? "Saving..."
            : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}
