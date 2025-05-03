"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface WorkoutPlanFiltersProps {
  filters: {
    difficulty: string
    duration: string
    status: string
    createdBy: string
  }
  onFilterChange: (filterName: string, value: string) => void
  onClearFilters: () => void
}

export const WorkoutPlanFilters: React.FC<WorkoutPlanFiltersProps> = ({ filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="mb-6 rounded-md border p-4">
      <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select value={filters.difficulty} onValueChange={(value) => onFilterChange("difficulty", value)}>
            <SelectTrigger id="difficulty">
              <SelectValue placeholder="All difficulties" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All difficulties</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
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
              <SelectItem value="">Any duration</SelectItem>
              <SelectItem value="short">Short (≤ 4 weeks)</SelectItem>
              <SelectItem value="medium">Medium (5-8 weeks)</SelectItem>
              <SelectItem value="long">Long ( ≥ 8 weeks)</SelectItem>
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
              <SelectItem value="all">Any trainer</SelectItem>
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
