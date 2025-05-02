import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useGetClients } from "@/Hooks/Service/Trainer/Use-Client";

interface ClientSelectorProps {
  onClientSelected: (clientId: string) => void;
  selectedClientId: string;
}

export function ClientSelector({
  onClientSelected,
  selectedClientId,
}: ClientSelectorProps) {
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useGetClients();

  // Use the data from the query or fallback to an empty array
  const clients = data?.clients ?? [];

  const selectedClient = clients.find(
    (client) => client._id === selectedClientId
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full md:w-[300px] justify-between"
        >
          {selectedClient ? selectedClient.name : "Select client..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full md:w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Search client..." />
          <CommandList>
            <CommandEmpty>
              {isLoading ? "Loading clients..." : "No client found."}
            </CommandEmpty>
            <CommandGroup>
              {clients.map((client) => (
                <CommandItem
                  key={client._id}
                  value={client._id}
                  onSelect={() => {
                    onClientSelected(
                      client._id === selectedClientId ? "" : client._id
                    );
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedClientId === client._id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                  {client.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
