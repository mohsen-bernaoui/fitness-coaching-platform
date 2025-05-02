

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
import { useToast } from "@/Hooks/UI/use-toast";

const formSchema = z.object({
  instagram: z.string().optional(),
  youtube: z.string().optional(),
  facebook: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface SocialMediaFormProps {
  socialMediaLinks?: any;
  updateSocialMedia: any;
}

export function SocialMediaForm({
  socialMediaLinks,
  updateSocialMedia,
}: SocialMediaFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      instagram: socialMediaLinks?.instagram || "",
      youtube: socialMediaLinks?.youtube || "",
      facebook: socialMediaLinks?.facebook || "",
    },
  });

  // Update form values when socialMediaLinks changes
  useEffect(() => {
    if (socialMediaLinks) {
      form.reset({
        instagram: socialMediaLinks.instagram || "",
        youtube: socialMediaLinks.youtube || "",
        facebook: socialMediaLinks.facebook || "",
      });
    }
  }, [socialMediaLinks, form]);

  function onSubmit(values: FormValues) {
    setIsSubmitting(true);

    updateSocialMedia.mutate(
      {
        instagram: values.instagram,
        youtube: values.youtube,
        facebook: values.facebook,
      },
      {
        onSuccess: () => {
          toast({
            title: "Social media updated",
            description:
              "Your social media links have been updated successfully.",
          });
          setIsSubmitting(false);
        },
        onError: (error) => {
          toast({
            title: "Error",
            description:
              "Failed to update social media links. Please try again.",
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
        <FormField
          control={form.control}
          name="instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instagram</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://instagram.com/yourusername"
                  {...field}
                />
              </FormControl>
              <FormDescription>Your Instagram profile URL</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="youtube"
          render={({ field }) => (
            <FormItem>
              <FormLabel>YouTube</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://youtube.com/c/yourchannel"
                  {...field}
                />
              </FormControl>
              <FormDescription>Your YouTube channel URL</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="facebook"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Facebook</FormLabel>
              <FormControl>
                <Input placeholder="https://facebook.com/yourpage" {...field} />
              </FormControl>
              <FormDescription>Your Facebook page URL</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting || updateSocialMedia.isLoading}
        >
          {isSubmitting || updateSocialMedia.isLoading
            ? "Saving..."
            : "Save Changes"}
        </Button>
      </form>
    </Form>
  );
}
