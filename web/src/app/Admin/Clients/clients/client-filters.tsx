

import type React from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ClientFiltersProps {
  filters: {
    fitnessLevel: string
    hasTrainer: string
    status: string
  }
  onFilterChange: (filterName: string, value: string) => void
  onClearFilters: () => void
}

export const ClientFilters: React.FC<ClientFiltersProps> = ({ filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="mb-6 rounded-md border p-4">
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="fitness-level">Fitness Level</Label>
          <Select value={filters.fitnessLevel} onValueChange={(value) => onFilterChange("fitnessLevel", value)}>
            <SelectTrigger id="fitness-level">
              <SelectValue placeholder="All levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="trainer-status">Trainer Status</Label>
          <Select value={filters.hasTrainer} onValueChange={(value) => onFilterChange("hasTrainer", value)}>
            <SelectTrigger id="trainer-status">
              <SelectValue placeholder="All clients" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All clients</SelectItem>
              <SelectItem value="assigned">With trainer</SelectItem>
              <SelectItem value="unassigned">Without trainer</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="active-status">Active Status</Label>
          <Select value={filters.status} onValueChange={(value) => onFilterChange("status", value)}>
            <SelectTrigger id="active-status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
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
