import { useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { summary, useCheckIns, useSendFeedback, weekOf, type CheckIn } from "@/Hooks/Service/Use-CheckIns";

function Answer({ checkIn }: { checkIn: CheckIn }) {
  const send = useSendFeedback();
  const [text, setText] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send.mutate({ id: checkIn._id, Feedback: text });
  };

  if (checkIn.Feedback) {
    return <p className="rounded-md border-l-4 border-primary bg-muted p-3">{checkIn.Feedback}</p>;
  }
  return (
    <form onSubmit={submit} className="space-y-2">
      <Textarea
        aria-label={`Feedback for ${checkIn.ClientName}`}
        placeholder="What should they keep, and what should they change?"
        required
        maxLength={1000}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit" size="sm" disabled={send.isLoading || !text.trim()}>
        Send feedback
      </Button>
    </form>
  );
}

export default function CheckInsPage() {
  const { data, isError } = useCheckIns("trainer");
  if (isError) return <p role="alert">Check-ins could not be loaded. Reload the page to try again.</p>;
  if (!data) return <p role="status">Loading check-ins…</p>;

  const waiting = data.CheckIns.filter((checkIn) => !checkIn.Feedback).length;
  // Unanswered first; the server already sends the newest week first.
  const ordered = [...data.CheckIns].sort((a, b) => Number(Boolean(a.Feedback)) - Number(Boolean(b.Feedback)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Check-ins</h1>
        <p className="text-muted-foreground">
          {waiting === 0 ? "Everyone has an answer." : `${waiting} waiting for your answer.`}
        </p>
      </div>
      {ordered.map((checkIn) => (
        <Card key={checkIn._id}>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2 text-base">
              {checkIn.ClientName}
              {!checkIn.Feedback && <Badge>Waiting</Badge>}
            </CardTitle>
            <CardDescription>
              {weekOf(checkIn.Week)} · {summary(checkIn)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {checkIn.Note && <p>{checkIn.Note}</p>}
            <Answer checkIn={checkIn} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
