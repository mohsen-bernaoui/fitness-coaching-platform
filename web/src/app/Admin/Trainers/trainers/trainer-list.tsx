

import type React from "react"
import { useState } from "react"
import { useGetAllTrainers } from "@/Hooks/Service/Admin/useAdminTrainers"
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
import { MoreHorizontal, Search, Filter, Star, Users, Calendar } from "lucide-react"
import { TrainerFilters } from "./trainer-filters"

export interface TrainerWithInfo {
  _id: string
  User: string
  Specialty?: string
  Certifications?: string[]
  Clients?: string[]
  Bio?: string
  ExperienceYears?: number
  Rating?: {
    average: number
    count: number
  }
  AvailableForHire?: boolean
  SocialMediaLinks?: {
    instagram?: string
    youtube?: string
    facebook?: string
  }
  info?: {
    FirstName: string
    LastName: string
    PhoneNumber: string
    Gender: "Male" | "Female"
    Dateofbirth: string
    Height: number
    Weight: number
    FitnessLevel?: "beginner" | "intermediate" | "advanced"
    Address?: {
      Country: string
      State: string
      City: string
      ZipCode: string
      Street: string
    }
  }
}

interface TrainerListProps {
  onViewDetails: (trainer: TrainerWithInfo) => void
  onEditTrainer: (trainer: TrainerWithInfo) => void
  onDeleteTrainer: (trainer: TrainerWithInfo) => void
}

export const TrainerList: React.FC<TrainerListProps> = ({ onViewDetails, onEditTrainer, onDeleteTrainer }) => {
  const { data, isLoading } = useGetAllTrainers()
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    specialty: "",
    experience: "",
    availability: "",
    rating: "",
  })

  const trainers = data?.Trainers || []
  const trainerInfos = data?.TrainerInformations || []

  // Combine trainer data with user information
  const trainersWithInfo: TrainerWithInfo[] = trainers.map((trainer) => {
    const trainerInfo = trainerInfos.find((info) => info.User.toString() === trainer.User.toString())
    return {
      ...trainer,
      info: trainerInfo,
    }
  })

  // Filter trainers based on search term and filters
  const filteredTrainers = trainersWithInfo.filter((trainer) => {
    if (!trainer.info) return false

    const fullName = `${trainer.info.FirstName} ${trainer.info.LastName}`.toLowerCase()
    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      (trainer.Specialty && trainer.Specialty.toLowerCase().includes(searchTerm.toLowerCase()))

    // Apply additional filters
    const matchesSpecialty =
      !filters.specialty ||
      (trainer.Specialty && trainer.Specialty.toLowerCase().includes(filters.specialty.toLowerCase()))

    const matchesExperience =
      !filters.experience ||
      (filters.experience === "0-2" && trainer.ExperienceYears !== undefined && trainer.ExperienceYears <= 2) ||
      (filters.experience === "3-5" &&
        trainer.ExperienceYears !== undefined &&
        trainer.ExperienceYears >= 3 &&
        trainer.ExperienceYears <= 5) ||
      (filters.experience === "6+" && trainer.ExperienceYears !== undefined && trainer.ExperienceYears >= 6)

    const matchesAvailability =
      !filters.availability ||
      (filters.availability === "available" && trainer.AvailableForHire) ||
      (filters.availability === "unavailable" && trainer.AvailableForHire === false)

    const matchesRating =
      !filters.rating ||
      (filters.rating === "4+" && trainer.Rating && trainer.Rating.average >= 4) ||
      (filters.rating === "3-4" && trainer.Rating && trainer.Rating.average >= 3 && trainer.Rating.average < 4) ||
      (filters.rating === "<3" && trainer.Rating && trainer.Rating.average < 3)

    return matchesSearch && matchesSpecialty && matchesExperience && matchesAvailability && matchesRating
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
      specialty: "",
      experience: "",
      availability: "",
      rating: "",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Trainers</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search trainers by name or specialty"
              type="search"
              placeholder="Search trainers by name or specialty..."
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
          <TrainerFilters filters={filters} onFilterChange={handleFilterChange} onClearFilters={clearFilters} />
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
                  <TableHead>Specialty</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Clients</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="w-[80px]">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTrainers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No trainers found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTrainers.map((trainer) => (
                    <TableRow key={trainer._id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            {trainer.info?.FirstName?.[0]}
                            {trainer.info?.LastName?.[0]}
                          </div>
                          <div>
                            {trainer.info?.FirstName} {trainer.info?.LastName}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{trainer.Specialty || "General Fitness"}</Badge>
                      </TableCell>
                      <TableCell>
                        {trainer.ExperienceYears ? (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                            <span>{trainer.ExperienceYears} years</span>
                          </div>
                        ) : (
                          "Not specified"
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-muted-foreground" />
                          <Badge variant="secondary">{trainer.Clients?.length || 0}</Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Star className="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {trainer.Rating?.average ? (
                              <>
                                <span>{trainer.Rating.average.toFixed(1)}</span>
                                <span className="ml-1 text-xs text-muted-foreground">({trainer.Rating.count || 0})</span>
                              </>
                            ) : (
                              <span className="text-muted-foreground">No ratings</span>
                            )}
                        </div>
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
                            <DropdownMenuItem onClick={() => onViewDetails(trainer)}>View details</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onEditTrainer(trainer)}>Edit trainer</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => onDeleteTrainer(trainer)}>
                              Delete trainer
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
