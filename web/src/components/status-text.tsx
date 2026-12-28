import { Badge } from "@/components/ui/badge";

interface StatusTextProps {
  readonly ok: boolean;
  readonly yes: string;
  readonly no: string;
}

/** The normal state stays quiet, so the rows that need attention stand out. */
export function StatusText({ ok, yes, no }: StatusTextProps) {
  if (ok) return <span className="text-muted-foreground">{yes}</span>;
  return <Badge variant="warning">{no}</Badge>;
}
