import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Medal,
  Calendar,
  CheckCircle,
  XCircle,
  Instagram,
  Youtube,
  Facebook,
  Pencil,
  User as UserIcon,
  Star, // Renamed to avoid conflict with User data
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProfile } from "@/Hooks/Service/Trainer/Use-Profile";
import { Link } from "react-router-dom";

export default function TrainerProfileView() {
  // Correct hook usage - directly destructure the returned object
  const { data: profileData, isLoading, error } = useGetProfile();

  // Handle loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Trainer Profile</h1>
          <Skeleton className="h-10 w-32" />
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/3" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Trainer Profile</h1>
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
  const { Trainer, User } = profileData ?? {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Trainer Profile</h1>
        <Link
          to="/Trainer/Edit-Profile"
          className="text-sm text-muted-foreground"
        >
          <Button className="gap-2">
            <Pencil className="h-4 w-4" />
            Update Profile
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Professional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Email</span>
              </div>
              <p className="font-medium">{User?.Email ?? "Not provided"}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Medal className="h-4 w-4" />
                <span>Specialty</span>
              </div>
              <p className="font-medium">
                {Trainer?.Specialty ?? "Not specified"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Experience</span>
            </div>
            <p className="font-medium">
              {Trainer?.ExperienceYears
                ? `${Trainer.ExperienceYears} years`
                : "Not specified"}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Star className="h-4 w-4" />
              <span>Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-medium">
                {Trainer?.Rating?.average
                  ? `${Trainer.Rating.average.toFixed(1)}/5`
                  : "No ratings yet"}
              </p>
              {Trainer?.Rating?.count > 0 && (
                <span className="text-sm text-muted-foreground">
                  ({Trainer.Rating.count}{" "}
                  {Trainer.Rating.count === 1 ? "review" : "reviews"})
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Medal className="h-4 w-4" />
              <span>Certifications</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {Trainer?.Certifications && Trainer.Certifications.length > 0 ? (
                Trainer.Certifications.map((cert: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {cert}
                  </Badge>
                ))
              ) : (
                <p className="text-muted-foreground">
                  No certifications listed
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>Bio</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {Trainer?.Bio ?? "No bio provided"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Available for hire:</span>
            {Trainer?.AvailableForHire ? (
              <div className="flex items-center gap-1 text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span>Yes</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-red-600">
                <XCircle className="h-4 w-4" />
                <span>No</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Social Media</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Trainer?.SocialMediaLinks &&
            (Object.keys(Trainer.SocialMediaLinks).length > 0 ? (
              <div className="grid gap-4 md:grid-cols-3">
                {Trainer.SocialMediaLinks.instagram && (
                  <div className="flex items-center gap-2">
                    <Instagram className="h-5 w-5 text-pink-600" />
                    <a
                      href={Trainer.SocialMediaLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                    >
                      Instagram
                    </a>
                  </div>
                )}

                {Trainer.SocialMediaLinks.youtube && (
                  <div className="flex items-center gap-2">
                    <Youtube className="h-5 w-5 text-red-600" />
                    <a
                      href={Trainer.SocialMediaLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                    >
                      YouTube
                    </a>
                  </div>
                )}

                {Trainer.SocialMediaLinks.facebook && (
                  <div className="flex items-center gap-2">
                    <Facebook className="h-5 w-5 text-blue-600" />
                    <a
                      href={Trainer.SocialMediaLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                    >
                      Facebook
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-muted-foreground">
                No social media links provided
              </p>
            ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Name</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.FirstName}{" "}
                {profileData?.UserInformation?.LastName}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Phone</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.PhoneNumber ?? "Not provided"}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Date of Birth</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.Dateofbirth
                  ? new Date(
                      profileData.UserInformation.Dateofbirth
                    ).toLocaleDateString()
                  : "Not provided"}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Gender</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.Gender ?? "Not specified"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <UserIcon className="h-4 w-4" />
              <span>Address</span>
            </div>
            {profileData?.UserInformation?.Address ? (
              <div className="text-sm">
                <p>{profileData.UserInformation.Address.Street}</p>
                <p>
                  {profileData.UserInformation.Address.City},{" "}
                  {profileData.UserInformation.Address.State}{" "}
                  {profileData.UserInformation.Address.ZipCode}
                </p>
                <p>{profileData.UserInformation.Address.Country}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">No address provided</p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Height</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.Height
                  ? `${profileData.UserInformation.Height} cm`
                  : "Not provided"}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserIcon className="h-4 w-4" />
                <span>Weight</span>
              </div>
              <p className="font-medium">
                {profileData?.UserInformation?.Weight
                  ? `${profileData.UserInformation.Weight} kg`
                  : "Not provided"}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Medal className="h-4 w-4" />
              <span>Fitness Level</span>
            </div>
            <p className="font-medium capitalize">
              {profileData?.UserInformation?.FitnessLevel ?? "Not specified"}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
