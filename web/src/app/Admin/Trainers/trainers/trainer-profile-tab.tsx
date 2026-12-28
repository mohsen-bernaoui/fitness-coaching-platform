import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, MapPin, Phone, Award, User, Briefcase, Link } from "lucide-react"

import { socialLink } from "@/lib/utils"

interface TrainerProfileTabProps {
  trainer: any
  trainerInfo: any
}

export const TrainerProfileTab: React.FC<TrainerProfileTabProps> = ({ trainer, trainerInfo }) => {
  // Calculate age from date of birth
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDifference = today.getMonth() - birthDate.getMonth()

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }

    return age
  }

  const age = trainerInfo.Dateofbirth ? calculateAge(trainerInfo.Dateofbirth) : "N/A"

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Gender</p>
                <p className="text-sm text-muted-foreground">{trainerInfo.Gender}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Age</p>
                <p className="text-sm text-muted-foreground">{age} years</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Phone Number</p>
                <p className="text-sm text-muted-foreground">{trainerInfo.PhoneNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Location</p>
                <p className="text-sm text-muted-foreground">
                  {trainerInfo.Address?.City}, {trainerInfo.Address?.Country}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {trainer.SocialMediaLinks?.instagram && (
              <div className="flex items-center gap-3">
                <Link className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Instagram</p>
                  <a
                    href={socialLink("instagram", trainer.SocialMediaLinks.instagram).url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    @{socialLink("instagram", trainer.SocialMediaLinks.instagram).handle}
                  </a>
                </div>
              </div>
            )}

            {trainer.SocialMediaLinks?.youtube && (
              <div className="flex items-center gap-3">
                <Link className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">YouTube</p>
                  <a
                    href={socialLink("youtube", trainer.SocialMediaLinks.youtube).url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {socialLink("youtube", trainer.SocialMediaLinks.youtube).handle}
                  </a>
                </div>
              </div>
            )}

            {trainer.SocialMediaLinks?.facebook && (
              <div className="flex items-center gap-3">
                <Link className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Facebook</p>
                  <a
                    href={socialLink("facebook", trainer.SocialMediaLinks.facebook).url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {socialLink("facebook", trainer.SocialMediaLinks.facebook).handle}
                  </a>
                </div>
              </div>
            )}

            {!trainer.SocialMediaLinks?.instagram &&
              !trainer.SocialMediaLinks?.youtube &&
              !trainer.SocialMediaLinks?.facebook && (
                <p className="text-sm text-muted-foreground">No social media links provided.</p>
              )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Specialty</p>
                <p className="text-sm text-muted-foreground">{trainer.Specialty || "General Fitness"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Experience</p>
                <p className="text-sm text-muted-foreground">
                  {trainer.ExperienceYears ? `${trainer.ExperienceYears} years` : "Not specified"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Certifications</p>
              {trainer.Certifications && trainer.Certifications.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {trainer.Certifications.map((cert: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {cert}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No certifications listed.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bio</CardTitle>
          </CardHeader>
          <CardContent>
            {trainer.Bio ? (
              <p className="text-sm">{trainer.Bio}</p>
            ) : (
              <p className="text-sm text-muted-foreground">No bio provided.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rating & Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Rating</p>
                <div className="flex items-center">
                  {trainer.Rating && trainer.Rating.average > 0 ? (
                    <>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={i < Math.round(trainer.Rating.average) ? "text-yellow-700" : "text-gray-300"}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-muted-foreground">
                        {trainer.Rating.average.toFixed(1)} ({trainer.Rating.count} reviews)
                      </span>
                    </>
                  ) : (
                    <span className="text-sm text-muted-foreground">No ratings yet</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Clients</p>
                <p className="text-sm text-muted-foreground">{trainer.Clients?.length || 0} active clients</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
