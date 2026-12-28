import { useGetClients } from "@/Hooks/Service/Trainer/Use-Client";

/** The trainer's clients with their names. */
export function useClientOptions() {
  const { data, isLoading } = useGetClients();
  const clients = (data?.Clients ?? []).map((client) => {
    const info = (data?.UserInformations ?? []).find((i) => i.User === client.User);
    return {
      ...client,
      name: info ? `${info.FirstName} ${info.LastName}` : `Client ${client._id}`,
    };
  });
  return { clients, isLoading };
}
