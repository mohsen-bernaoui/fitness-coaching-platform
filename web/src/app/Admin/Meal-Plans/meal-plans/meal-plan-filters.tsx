

import type React from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface MealPlanFiltersProps {
  filters: {
    calories: string
    duration: string
    status: string
    createdBy: string
  }
  onFilterChange: (filterName: string, value: string) => void
  onClearFilters: () => void
}

export const MealPlanFilters: React.FC<MealPlanFiltersProps> = ({ filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="mb-6 rounded-md border p-4">
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="calories">Caloric Content</Label>
          <Select value={filters.calories} onValueChange={(value) => onFilterChange("calories", value)}>
            <SelectTrigger id="calories">
              <SelectValue placeholder="All calorie ranges" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All calorie ranges</SelectItem>
              <SelectItem value="low">Low (≤ 1500 kcal)</SelectItem>
              <SelectItem value="medium">Medium (1501-2500 kcal)</SelectItem>
              <SelectItem value="high">High (≥ 2500 kcal)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration</Label>
          <Select value={filters.duration} onValueChange={(value) => onFilterChange("duration", value)}>
            <SelectTrigger id="duration">
              <SelectValue placeholder="Any duration" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any duration</SelectItem>
              <SelectItem value="short">Short (≤ 7 days)</SelectItem>
              <SelectItem value="medium">Medium (8-14 days)</SelectItem>
              <SelectItem value="long">Long (≥ 14 days)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={filters.status} onValueChange={(value) => onFilterChange("status", value)}>
            <SelectTrigger id="status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="createdBy">Created By</Label>
          <Select value={filters.createdBy} onValueChange={(value) => onFilterChange("createdBy", value)}>
            <SelectTrigger id="createdBy">
              <SelectValue placeholder="Any trainer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any trainer</SelectItem>
              {/* This would typically be populated from a list of trainers */}
              <SelectItem value="John Doe">John Doe</SelectItem>
              <SelectItem value="Jane Smith">Jane Smith</SelectItem>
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
