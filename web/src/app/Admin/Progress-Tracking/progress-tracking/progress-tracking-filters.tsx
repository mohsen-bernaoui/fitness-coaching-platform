

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, Filter, X } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface ProgressTrackingFiltersProps {
  filters: {
    clientName: string
    dateRange: {
      from: Date | undefined
      to: Date | undefined
    }
    hasMeasurements: boolean
    hasWorkoutData: boolean
    hasNutritionData: boolean
  }
  setFilters: React.Dispatch<
    React.SetStateAction<{
      clientName: string
      dateRange: {
        from: Date | undefined
        to: Date | undefined
      }
      hasMeasurements: boolean
      hasWorkoutData: boolean
      hasNutritionData: boolean
    }>
  >
}

export const ProgressTrackingFilters: React.FC<ProgressTrackingFiltersProps> = ({ filters, setFilters }) => {
  const [date, setDate] = useState<{
    from: Date | undefined
    to: Date | undefined
  }>({
    from: filters.dateRange.from,
    to: filters.dateRange.to,
  })

  const handleDateSelect = (range: { from: Date | undefined; to: Date | undefined }) => {
    setDate(range)
    setFilters((prev) => ({
      ...prev,
      dateRange: range,
    }))
  }

  const resetFilters = () => {
    setFilters({
      clientName: "",
      dateRange: {
        from: undefined,
        to: undefined,
      },
      hasMeasurements: false,
      hasWorkoutData: false,
      hasNutritionData: false,
    })
    setDate({
      from: undefined,
      to: undefined,
    })
  }

  const hasActiveFilters =
    filters.clientName !== "" ||
    filters.dateRange.from !== undefined ||
    filters.dateRange.to !== undefined ||
    filters.hasMeasurements ||
    filters.hasWorkoutData ||
    filters.hasNutritionData

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2">
        <div className="relative flex-1">
          <Input aria-label="Search by client name"
            placeholder="Search by client name..."
            value={filters.clientName}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                clientName: e.target.value,
              }))
            }
            className="pl-8"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          {filters.clientName && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  clientName: "",
                }))
              }
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Clear search</span>
            </Button>
          )}
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-1 border-dashed">
              <Filter className="h-3.5 w-3.5" />
              <span>Filter</span>
              {hasActiveFilters && (
                <span className="ml-1 rounded-full bg-primary px-1 text-[10px] text-primary-foreground">!</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[320px] p-4" align="start">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium">Date Range</h4>
                <div className="grid gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        id="date"
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !date.from && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date.from ? (
                          date.to ? (
                            <>
                              {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                            </>
                          ) : (
                            format(date.from, "LLL dd, y")
                          )
                        ) : (
                          <span>Pick a date range</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date.from}
                        selected={date}
                        onSelect={handleDateSelect}
                        numberOfMonths={2}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Data Filters</h4>
                <div className="grid gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasMeasurements"
                      checked={filters.hasMeasurements}
                      onCheckedChange={(checked) =>
                        setFilters((prev) => ({
                          ...prev,
                          hasMeasurements: checked === true,
                        }))
                      }
                    />
                    <Label htmlFor="hasMeasurements">Has body measurements</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasWorkoutData"
                      checked={filters.hasWorkoutData}
                      onCheckedChange={(checked) =>
                        setFilters((prev) => ({
                          ...prev,
                          hasWorkoutData: checked === true,
                        }))
                      }
                    />
                    <Label htmlFor="hasWorkoutData">Has workout data</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hasNutritionData"
                      checked={filters.hasNutritionData}
                      onCheckedChange={(checked) =>
                        setFilters((prev) => ({
                          ...prev,
                          hasNutritionData: checked === true,
                        }))
                      }
                    />
                    <Label htmlFor="hasNutritionData">Has nutrition data</Label>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className={cn("mt-2", !hasActiveFilters && "hidden")}
                onClick={resetFilters}
              >
                Reset Filters
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
