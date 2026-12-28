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
  Star,
  Mail,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProfile } from "@/Hooks/Service/Trainer/Use-Profile";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { socialLink } from "@/lib/utils";

const SOCIALS = [
  { key: "instagram", name: "Instagram", Icon: Instagram },
  { key: "youtube", name: "YouTube", Icon: Youtube },
  { key: "facebook", name: "Facebook", Icon: Facebook },
] as const;

function Detail({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="space-y-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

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
        <Button asChild className="gap-2">
          <Link to="/Trainer/Edit-Profile">
            <Pencil className="h-4 w-4" />
            Update Profile
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Professional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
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
              <div className="flex items-center gap-1 text-green-700">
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
        <CardContent>
          {SOCIALS.some(({ key }) => Trainer?.SocialMediaLinks?.[key]) ? (
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {SOCIALS.filter(({ key }) => Trainer?.SocialMediaLinks?.[key]).map(({ key, name, Icon }) => (
                <li key={key}>
                  <a
                    href={socialLink(key, Trainer.SocialMediaLinks[key]).url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm hover:underline"
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No social media links yet. Add them with Update Profile.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Personal Information</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-x-4 gap-y-6 md:grid-cols-2">
            <Detail label="Name">
              {profileData?.UserInformation?.FirstName} {profileData?.UserInformation?.LastName}
            </Detail>
            <Detail label="Phone">{profileData?.UserInformation?.PhoneNumber ?? "Not provided"}</Detail>
            <Detail label="Date of Birth">
              {profileData?.UserInformation?.Dateofbirth
                ? new Date(profileData.UserInformation.Dateofbirth).toLocaleDateString()
                : "Not provided"}
            </Detail>
            <Detail label="Gender">{profileData?.UserInformation?.Gender ?? "Not specified"}</Detail>
            <Detail label="Height">
              {profileData?.UserInformation?.Height ? `${profileData.UserInformation.Height} cm` : "Not provided"}
            </Detail>
            <Detail label="Weight">
              {profileData?.UserInformation?.Weight ? `${profileData.UserInformation.Weight} kg` : "Not provided"}
            </Detail>
            <Detail label="Fitness Level">
              <span className="capitalize">{profileData?.UserInformation?.FitnessLevel ?? "Not specified"}</span>
            </Detail>
            <Detail label="Address">
              {profileData?.UserInformation?.Address ? (
                <>
                  <span className="block">{profileData.UserInformation.Address.Street}</span>
                  <span className="block">
                    {profileData.UserInformation.Address.City}, {profileData.UserInformation.Address.State}{" "}
                    {profileData.UserInformation.Address.ZipCode}
                  </span>
                  <span className="block">{profileData.UserInformation.Address.Country}</span>
                </>
              ) : (
                "Not provided"
              )}
            </Detail>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
