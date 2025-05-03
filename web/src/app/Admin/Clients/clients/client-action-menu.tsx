

import type React from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import type { ClientWithInfo } from "./client-list"

interface ClientActionMenuProps {
  client: ClientWithInfo
  onViewDetails: (client: ClientWithInfo) => void
  onEditClient: (client: ClientWithInfo) => void
  onAssignTrainer: (client: ClientWithInfo) => void
  onDeleteClient: (client: ClientWithInfo) => void
}

export const ClientActionMenu: React.FC<ClientActionMenuProps> = ({
  client,
  onViewDetails,
  onEditClient,
  onAssignTrainer,
  onDeleteClient,
}) => {
  return (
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
  )
}
