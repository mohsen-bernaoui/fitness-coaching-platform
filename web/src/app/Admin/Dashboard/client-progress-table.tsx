import type React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { TrendingDown } from "lucide-react";

interface ClientProgressData {
  _id: string;
  FirstName: string;
  LastName: string;
  progressTrackingCount: number;
  latestWeight: number;
  latestBodyFat: number;
}

interface ClientProgressTableProps {
  data: ClientProgressData[];
  isLoading: boolean;
}

export const ClientProgressTable: React.FC<ClientProgressTableProps> = ({
  data,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Client Name</TableHead>
          <TableHead className="text-right">Progress Entries</TableHead>
          <TableHead className="text-right">Latest Weight</TableHead>
          <TableHead className="text-right">Latest Body Fat %</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center">
              No client progress data available
            </TableCell>
          </TableRow>
        ) : (
          data.map((client) => (
            <TableRow key={client._id}>
              <TableCell className="font-medium">
                {client.FirstName} {client.LastName}{" "}
              </TableCell>
              <TableCell className="text-right">
                {client.progressTrackingCount}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  {client.latestWeight ? (
                    <>
                      <Badge variant="outline">{client.latestWeight} kg</Badge>
                      <TrendingDown className="h-4 w-4 text-green-500" />
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      No data
                    </span>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  {client.latestBodyFat ? (
                    <>
                      <Badge variant="outline">
                        {client.latestBodyFat.toFixed(1)}%
                      </Badge>
                      <TrendingDown className="h-4 w-4 text-green-500" />
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      No data
                    </span>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
