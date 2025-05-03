import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Calendar, ArrowUpRight } from "lucide-react"

interface MealPlanClientsTabProps {
  clients: any[]
}

export const MealPlanClientsTab: React.FC<MealPlanClientsTabProps> = ({ clients }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Clients</CardTitle>
      </CardHeader>
      <CardContent>
        {clients.length === 0 ? (
          <div className="text-center py-6">
            <User className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <h3 className="mt-4 text-lg font-medium">No clients assigned</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This meal plan hasn't been assigned to any clients yet.
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Dietary Preferences</TableHead>
                <TableHead>Assigned On</TableHead>
                <TableHead>Adherence</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {client.info?.FirstName?.[0]}
                          {client.info?.LastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {client.info?.FirstName} {client.info?.LastName}
                        </p>
                        <p className="text-xs text-muted-foreground">{client.info?.PhoneNumber}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {client.DietaryPreferences && client.DietaryPreferences.length > 0 ? (
                        client.DietaryPreferences.slice(0, 2).map((pref: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {pref}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground">No preferences</span>
                      )}
                      {client.DietaryPreferences && client.DietaryPreferences.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{client.DietaryPreferences.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs">
                        {client.assignedDate ? new Date(client.assignedDate).toLocaleDateString() : "Unknown"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <div
                        className="bg-primary h-2.5 rounded-full"
                        style={{ width: `${client.adherence || 0}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">{client.adherence || 0}% adherence</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="sr-only">View client</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
