import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ENERGY, summary, useCheckIns, useSaveCheckIn, weekOf, type CheckIn } from "@/Hooks/Service/Use-CheckIns";

const optionalNumber = (value: string) => (value === "" ? null : Number(value));

function CheckInForm({ week, current }: { week: string; current?: CheckIn }) {
  const save = useSaveCheckIn();
  const [energy, setEnergy] = useState(current?.Energy ?? 0);
  const [weight, setWeight] = useState(String(current?.Weight ?? ""));
  const [sleep, setSleep] = useState(String(current?.SleepHours ?? ""));
  const [note, setNote] = useState(current?.Note ?? "");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.mutate({ Energy: energy, Weight: optionalNumber(weight), SleepHours: optionalNumber(sleep), Note: note });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{weekOf(week)}</CardTitle>
        <CardDescription>Two minutes. Your coach reads it and answers.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">How was your energy?</legend>
            <div className="flex flex-wrap gap-2">
              {ENERGY.map((label, index) => (
                <label
                  key={label}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-sm focus-within:ring-2 focus-within:ring-ring ${
                    energy === index + 1 ? "bg-primary text-primary-foreground" : "bg-background"
                  }`}
                >
                  <input
                    type="radio"
                    name="energy"
                    className="sr-only"
                    required
                    checked={energy === index + 1}
                    onChange={() => setEnergy(index + 1)}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input id="weight" type="number" step="0.1" min="20" max="400" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sleep">Sleep per night (hours)</Label>
              <Input id="sleep" type="number" step="0.5" min="0" max="16" value={sleep} onChange={(e) => setSleep(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="note">Anything your coach should know?</Label>
            <Textarea id="note" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <Button type="submit" disabled={save.isLoading}>
            {current ? "Update check-in" : "Send check-in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function CheckInPage() {
  const { data, isError } = useCheckIns("client");
  if (isError) return <p role="alert">Your check-ins could not be loaded. Reload the page to try again.</p>;
  if (!data) return <p role="status">Loading your check-ins…</p>;

  const current = data.CheckIns.find((checkIn) => checkIn.Week === data.Week);
  const past = data.CheckIns.filter((checkIn) => checkIn.Week !== data.Week || checkIn.Feedback);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Weekly check-in</h1>
      {current?.Feedback ? (
        <p role="status">Your coach has answered this week. The next check-in opens on Monday.</p>
      ) : (
        <CheckInForm key={current?._id ?? "new"} week={data.Week!} current={current} />
      )}
      {past.length > 0 && (
        <section aria-labelledby="history" className="space-y-3">
          <h2 id="history" className="text-lg font-semibold">What your coach said</h2>
          {past.map((checkIn) => (
            <Card key={checkIn._id}>
              <CardHeader>
                <CardTitle className="text-base">{weekOf(checkIn.Week)}</CardTitle>
                <CardDescription>{summary(checkIn)}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {checkIn.Note && <p>{checkIn.Note}</p>}
                {checkIn.Feedback ? (
                  <p className="rounded-md border-l-4 border-primary bg-muted p-3">{checkIn.Feedback}</p>
                ) : (
                  <p className="text-muted-foreground">No answer yet.</p>
                )}
              </CardContent>
            </Card>
          ))}
        </section>
      )}
    </div>
  );
}
