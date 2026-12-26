import { useGetAllClients } from "@/Hooks/Service/Admin/useAdminClients"


import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Search } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { useUpdateMealPlan } from "@/Hooks/Service/Admin/useAdminMealPlans"

interface MealPlanAssignDialogProps {
  plan: any
  onSuccess: () => void
  onCancel: () => void
}

export const MealPlanAssignDialog: React.FC<MealPlanAssignDialogProps> = ({ plan, onSuccess, onCancel }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedClientIds, setSelectedClientIds] = useState<string[]>(
    plan.AssignedTo?.map((client: any) => (typeof client === "string" ? client : client._id)) || [],
  )
  const { data, isLoading } = useGetAllClients()
  const clients: any[] = (data?.Clients ?? []).map((client: any) => {
    const info = data?.ClientInformations?.find((entry: any) => entry.User === client.User)
    return {
      _id: client._id,
      name: info ? `${info.FirstName} ${info.LastName}` : "Client",
      fitnessLevel: info?.FitnessLevel ?? "",
      trainer: client.Trainer ? "Assigned" : "Unassigned",
      dietaryPreferences: client.DietaryPreferences ?? [],
      restrictions: client.Restrictions ?? [],
    }
  })

  const updateMealPlan = useUpdateMealPlan()

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.dietaryPreferences.some((pref: string) => pref.toLowerCase().includes(searchTerm.toLowerCase())) ||
      client.restrictions.some((rest: string) => rest.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleToggleClient = (clientId: string) => {
    setSelectedClientIds((prev) =>
      prev.includes(clientId) ? prev.filter((id) => id !== clientId) : [...prev, clientId],
    )
  }

  const handleAssign = () => {
    updateMealPlan.mutate(
      {
        planId: plan._id,
        data: {
          AssignedTo: selectedClientIds,
        },
      },
      {
        onSuccess: () => {
          onSuccess()
        },
      },
    )
  }

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Meal Plan to Clients</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input aria-label="Search clients by name or dietary preferences"
              type="search"
              placeholder="Search clients by name or dietary preferences..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
              {filteredClients.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">No clients found.</p>
              ) : (
                filteredClients.map((client) => (
                  <div
                    key={client._id}
                    className="flex items-center space-x-2 rounded-md border p-4"
                    data-state={selectedClientIds.includes(client._id) ? "checked" : "unchecked"}
                  >
                    <input
                      type="checkbox"
                      id={client._id}
                      checked={selectedClientIds.includes(client._id)}
                      onChange={() => handleToggleClient(client._id)}
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <Label htmlFor={client._id} className="flex flex-1 cursor-pointer justify-between">
                      <div>
                        <p className="font-medium">{client.name}</p>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {client.dietaryPreferences.map((pref: string, idx: number) => (
                            <Badge key={`pref-${idx}`} variant="secondary" className="text-xs">
                              {pref}
                            </Badge>
                          ))}
                          {client.restrictions.map((rest: string, idx: number) => (
                            <Badge
                              key={`rest-${idx}`}
                              variant="outline"
                              className="text-xs text-destructive border-destructive"
                            >
                              No {rest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Label>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={updateMealPlan.isLoading}>
            Assign to {selectedClientIds.length} Clients
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
