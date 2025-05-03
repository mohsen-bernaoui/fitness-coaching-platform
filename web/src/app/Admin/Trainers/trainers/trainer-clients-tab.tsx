import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Calendar, ArrowUpRight } from "lucide-react"

interface TrainerClientsTabProps {
  clients: any[]
  clientInfo: any[]
}

export const TrainerClientsTab: React.FC<TrainerClientsTabProps> = ({ clients, clientInfo }) => {
  // Combine client data with user information
  const clientsWithInfo = clients.map((client) => {
    const info = clientInfo.find((info) => info.User.toString() === client.User.toString())
    return {
      ...client,
      info,
    }
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Assigned Clients</CardTitle>
      </CardHeader>
      <CardContent>
        {clientsWithInfo.length === 0 ? (
          <div className="text-center py-6">
            <User className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
            <h3 className="mt-4 text-lg font-medium">No clients assigned</h3>
            <p className="mt-2 text-sm text-muted-foreground">This trainer doesn't have any clients assigned yet.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Fitness Level</TableHead>
                <TableHead>Goals</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientsWithInfo.map((client) => (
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
                    <Badge variant="outline" className="capitalize">
                      {client.info?.FitnessLevel || "Not set"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {client.FitnessGoals && client.FitnessGoals.length > 0 ? (
                        client.FitnessGoals.slice(0, 2).map((goal: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {goal}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-xs text-muted-foreground">No goals set</span>
                      )}
                      {client.FitnessGoals && client.FitnessGoals.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{client.FitnessGoals.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {client.lastActive ? (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-xs">{new Date(client.lastActive).toLocaleDateString()}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">Never</span>
                    )}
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
