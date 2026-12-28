

import type React from "react"
import { useState } from "react"
import { useGetAllClients } from "@/Hooks/Service/Admin/useAdminClients"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { MoreHorizontal, Search, Filter } from "lucide-react"
import { ClientFilters } from "./client-filters"

export interface ClientWithInfo {
  _id: string
  User: string
  Trainer?: string
  FitnessGoals?: string[]
  PreferredWorkoutTypes?: string[]
  DietaryPreferences?: string[]
  Restrictions?: string[]
  Active?: boolean
  info?: {
    FirstName: string
    LastName: string
    PhoneNumber: string
    FitnessLevel?: "beginner" | "intermediate" | "advanced"
    Gender: "Male" | "Female"
    Height: number
    Weight: number
    Address?: {
      Country: string
      State: string
      City: string
      ZipCode: string
      Street: string
    }
  }
}

interface ClientListProps {
  onViewDetails: (client: ClientWithInfo) => void
  onEditClient: (client: ClientWithInfo) => void
  onAssignTrainer: (client: ClientWithInfo) => void
  onDeleteClient: (client: ClientWithInfo) => void
}

export const ClientList: React.FC<ClientListProps> = ({
  onViewDetails,
  onEditClient,
  onAssignTrainer,
  onDeleteClient,
}) => {
  const { data, isLoading } = useGetAllClients()
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    fitnessLevel: "",
    hasTrainer: "",
    status: "",
  })

  const clients = data?.Clients || []
  const clientInfos = data?.ClientInformations || []

  // Combine client data with user information
  const clientsWithInfo: ClientWithInfo[] = clients.map((client) => {
    const clientInfo = clientInfos.find((info) => info.User.toString() === client.User.toString())
    return {
      ...client,
      info: clientInfo,
    }
  })

  // Filter clients based on search term and filters
  const filteredClients = clientsWithInfo.filter((client) => {
    if (!client.info) return false

    const fullName = `${client.info.FirstName} ${client.info.LastName}`.toLowerCase()
    const matchesSearch = fullName.includes(searchTerm.toLowerCase())

    // Apply additional filters
    const matchesFitnessLevel = !filters.fitnessLevel || client.info.FitnessLevel === filters.fitnessLevel.toLowerCase()

    const matchesTrainerStatus =
      !filters.hasTrainer ||
      (filters.hasTrainer === "assigned" && client.Trainer) ||
      (filters.hasTrainer === "unassigned" && !client.Trainer)

    const matchesActiveStatus =
      !filters.status ||
      (filters.status === "active" && client.Active) ||
      (filters.status === "inactive" && !client.Active)

    return matchesSearch && matchesFitnessLevel && matchesTrainerStatus && matchesActiveStatus
  })

  const toggleFilters = () => setShowFilters(!showFilters)

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters({
      ...filters,
      [filterName]: value,
    })
  }

  const clearFilters = () => {
    setFilters({
      fitnessLevel: "",
      hasTrainer: "",
      status: "",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Clients</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search clients by name"
              type="search"
              placeholder="Search clients by name..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="w-full md:w-auto" onClick={toggleFilters}>
            <Filter className="mr-2 h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        {showFilters && (
          <ClientFilters filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} />
        )}

        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Fitness Level</TableHead>
                  <TableHead>Trainer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No clients found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredClients.map((client) => (
                    <TableRow key={client._id}>
                      <TableCell className="font-medium">
                        {client.info?.FirstName} {client.info?.LastName}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span>{client.info?.PhoneNumber}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {client.info?.FitnessLevel || "Not set"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {client.Trainer ? <Badge>Assigned</Badge> : <Badge variant="outline">Unassigned</Badge>}
                      </TableCell>
                      <TableCell>
                        <Badge variant={client.Active ? "default" : "secondary"}>
                          {client.Active ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onViewDetails(client)}>View details</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEditClient(client)}>Edit client</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => onAssignTrainer(client)}>
                              {client.Trainer ? "Change trainer" : "Assign trainer"}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => onDeleteClient(client)}>
                              Delete client
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
