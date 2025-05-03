import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, MapPin, Phone, Ruler, Weight, User } from "lucide-react"

interface ClientProfileTabProps {
  client: any
  clientInfo: any
}

export const ClientProfileTab: React.FC<ClientProfileTabProps> = ({ client, clientInfo }) => {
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

  const age = clientInfo.Dateofbirth ? calculateAge(clientInfo.Dateofbirth) : "N/A"

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Gender</p>
              <p className="text-sm text-muted-foreground">{clientInfo.Gender}</p>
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
              <p className="text-sm text-muted-foreground">{clientInfo.PhoneNumber}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Physical Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Ruler className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Height</p>
              <p className="text-sm text-muted-foreground">{clientInfo.Height} cm</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Weight className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Weight</p>
              <p className="text-sm text-muted-foreground">{clientInfo.Weight} kg</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-sm text-muted-foreground">
                {clientInfo.Address?.City}, {clientInfo.Address?.Country}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
