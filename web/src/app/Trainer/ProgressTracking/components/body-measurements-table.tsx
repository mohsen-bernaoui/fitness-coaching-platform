import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ProgressEntry } from "@/hooks/use-progress"

interface BodyMeasurementsTableProps {
  data?: ProgressEntry[]
}

export function BodyMeasurementsTable({ data }: BodyMeasurementsTableProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Body Measurements</CardTitle>
          <CardDescription>No measurement data available</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  // Sort data by date (newest first)
  const sortedData = [...data].sort((a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime())

  return (
    <Card>
      <CardHeader>
        <CardTitle>Body Measurements</CardTitle>
        <CardDescription>Client's body measurements over time</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Chest (cm)</TableHead>
                <TableHead>Waist (cm)</TableHead>
                <TableHead>Hips (cm)</TableHead>
                <TableHead>Arms (cm)</TableHead>
                <TableHead>Thighs (cm)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((entry, index) => (
                <TableRow key={index}>
                  <TableCell>{new Date(entry.Date).toLocaleDateString()}</TableCell>
                  <TableCell>{entry.BodyMeasurements?.Chest || "N/A"}</TableCell>
                  <TableCell>{entry.BodyMeasurements?.Waist || "N/A"}</TableCell>
                  <TableCell>{entry.BodyMeasurements?.Hips || "N/A"}</TableCell>
                  <TableCell>{entry.BodyMeasurements?.Arms || "N/A"}</TableCell>
                  <TableCell>{entry.BodyMeasurements?.Thighs || "N/A"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
