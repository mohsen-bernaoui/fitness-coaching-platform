

import type React from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TrainerFiltersProps {
  filters: {
    specialty: string
    experience: string
    availability: string
    rating: string
  }
  onFilterChange: (filterName: string, value: string) => void
  onClearFilters: () => void
}

export const TrainerFilters: React.FC<TrainerFiltersProps> = ({ filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="mb-6 rounded-md border p-4">
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="specialty">Specialty</Label>
          <Select value={filters.specialty} onValueChange={(value) => onFilterChange("specialty", value)}>
            <SelectTrigger id="specialty">
              <SelectValue placeholder="All specialties" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All specialties</SelectItem>
              <SelectItem value="weight loss">Weight Loss</SelectItem>
              <SelectItem value="strength">Strength Training</SelectItem>
              <SelectItem value="cardio">Cardio</SelectItem>
              <SelectItem value="yoga">Yoga</SelectItem>
              <SelectItem value="pilates">Pilates</SelectItem>
              <SelectItem value="nutrition">Nutrition</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience">Experience</Label>
          <Select value={filters.experience} onValueChange={(value) => onFilterChange("experience", value)}>
            <SelectTrigger id="experience">
              <SelectValue placeholder="Any experience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any experience</SelectItem>
              <SelectItem value="0-2">0-2 years</SelectItem>
              <SelectItem value="3-5">3-5 years</SelectItem>
              <SelectItem value="6+">6+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="availability">Availability</Label>
          <Select value={filters.availability} onValueChange={(value) => onFilterChange("availability", value)}>
            <SelectTrigger id="availability">
              <SelectValue placeholder="All trainers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All trainers</SelectItem>
              <SelectItem value="available">Available for hire</SelectItem>
              <SelectItem value="unavailable">Not available</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="rating">Rating</Label>
          <Select value={filters.rating} onValueChange={(value) => onFilterChange("rating", value)}>
            <SelectTrigger id="rating">
              <SelectValue placeholder="Any rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any rating</SelectItem>
              <SelectItem value="4+">4+ stars</SelectItem>
              <SelectItem value="3-4">3-4 stars</SelectItem>
              <SelectItem value="<3">Below 3 stars</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="outline" onClick={onClearFilters}>
          Clear Filters
        </Button>
      </div>
    </div>
  )
}
