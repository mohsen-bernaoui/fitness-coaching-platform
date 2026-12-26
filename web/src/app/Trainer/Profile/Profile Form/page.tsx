import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrainerProfileForm } from "./trainer-profile-form";
import { SocialMediaForm } from "./social-media-form";
import { useTrainerProfile } from "@/Hooks/Service/Trainer/Use-Profile";

export default function ProfilePage() {
  // Use the combined hook for all profile-related functionality
  const { fetchProfile, updateProfessionalInfo, updateSocialMedia } =
    useTrainerProfile();

  // Extract data and loading state
  const { data: profileData, isLoading, error } = fetchProfile;

  // Handle loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Profile Edit</h1>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-32 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-6">
            <p className="text-red-600">
              Failed to load profile data. Please try again later.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Extract data from the response
  const { Trainer, User } = profileData || {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <div className="text-sm text-muted-foreground">
          {User?.Email && <p>Email: {User.Email}</p>}
        </div>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Professional Info</TabsTrigger>
          <TabsTrigger value="social">Social Media</TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="mt-6">
          <TrainerProfileForm
            trainerData={Trainer}
            updateProfile={updateProfessionalInfo}
          />
        </TabsContent>
        <TabsContent value="social" className="mt-6">
          <SocialMediaForm
            socialMediaLinks={Trainer?.SocialMediaLinks}
            updateSocialMedia={updateSocialMedia}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
