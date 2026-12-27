import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/UI/use-toast";

export type CheckIn = {
  _id: string;
  Week: string;
  Energy: number;
  Weight?: number;
  SleepHours?: number;
  Note?: string;
  Feedback?: string;
  ClientName?: string;
};

export const ENERGY = ["Exhausted", "Low", "Fine", "Good", "Great"];

export const weekOf = (iso: string) =>
  `Week of ${new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "long", timeZone: "UTC" })}`;

/** "Energy: Good · 82 kg · 7 h of sleep", skipping what was not filled in. */
export const summary = (checkIn: CheckIn) =>
  [
    `Energy: ${ENERGY[checkIn.Energy - 1]}`,
    checkIn.Weight && `${checkIn.Weight} kg`,
    checkIn.SleepHours && `${checkIn.SleepHours} h of sleep`,
  ]
    .filter(Boolean)
    .join(" · ");

export function useCheckIns(area: "client" | "trainer") {
  return useQuery(["checkIns", area], async () => {
    const { data } = await axios.get(`/api/${area}/check-ins`, { withCredentials: true });
    return data as { Week?: string; CheckIns: CheckIn[] };
  });
}

function useSend<Body>(send: (body: Body) => Promise<unknown>, done: string) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  return useMutation(send, {
    onSuccess: () => {
      queryClient.invalidateQueries("checkIns");
      toast({ title: done });
    },
    onError: (error: any) => {
      toast({ title: "Not saved", description: error.response?.data?.message ?? error.message, variant: "destructive" });
    },
  });
}

export const useSaveCheckIn = () =>
  useSend(
    (body: Record<string, unknown>) => axios.put("/api/client/check-ins/current", body, { withCredentials: true }),
    "Check-in sent to your coach",
  );

export const useSendFeedback = () =>
  useSend(
    ({ id, Feedback }: { id: string; Feedback: string }) =>
      axios.put(`/api/trainer/check-ins/${id}/feedback`, { Feedback }, { withCredentials: true }),
    "Feedback sent",
  );
