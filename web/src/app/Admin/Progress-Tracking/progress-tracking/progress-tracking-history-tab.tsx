import type React from "react";
import { useGetAllProgressTrackings } from "@/Hooks/Service/Admin/useAdminProgressTracking";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  LineChart as LineCharts,
  Calendar,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ProgressTrackingHistoryTabProps {
  clientId: string;
  currentTrackingId: string;
}

export const ProgressTrackingHistoryTab: React.FC<
  ProgressTrackingHistoryTabProps
> = ({ clientId, currentTrackingId }) => {
  const { data, isLoading } = useGetAllProgressTrackings();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  // Filter progress trackings for this client and sort by date
  const clientTrackings = data?.ProgressTrackings?.filter(
    (tracking: any) => tracking.Client._id === clientId
  ).sort(
    (a: any, b: any) => new Date(b.Date).getTime() - new Date(a.Date).getTime()
  );

  if (!clientTrackings || clientTrackings.length <= 1) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No History Available</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            There is not enough historical data to show progress trends for this
            client.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Prepare data for charts
  const dates = clientTrackings.map((tracking: any) =>
    new Date(tracking.Date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  );
  const weights = clientTrackings.map(
    (tracking: any) => tracking.Weight || null
  );
  const bodyFats = clientTrackings.map(
    (tracking: any) => tracking.BodyFatPercentage || null
  );

  // Calculate trends
  const calculateTrend = (current: number | null, previous: number | null) => {
    if (current === null || previous === null) return null;
    return ((current - previous) / previous) * 100;
  };

  const currentTracking = clientTrackings.find(
    (tracking: any) => tracking._id === currentTrackingId
  );
  const previousTracking = clientTrackings.find(
    (tracking: any) =>
      tracking._id !== currentTrackingId &&
      tracking.Weight &&
      tracking.BodyFatPercentage
  );

  const weightTrend = calculateTrend(
    currentTracking?.Weight || null,
    previousTracking?.Weight || null
  );
  const bodyFatTrend = calculateTrend(
    currentTracking?.BodyFatPercentage || null,
    previousTracking?.BodyFatPercentage || null
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LineChart className="h-5 w-5 text-primary" />
            Progress Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <Chart
              type="line"
              data={{
                labels: dates.reverse(),
                datasets: [
                  {
                    label: "Weight (kg)",
                    data: weights.reverse(),
                    borderColor: "rgb(75, 192, 192)",
                    backgroundColor: "rgba(75, 192, 192, 0.5)",
                    yAxisID: "y",
                    tension: 0.2,
                  },
                  {
                    label: "Body Fat (%)",
                    data: bodyFats.reverse(),
                    borderColor: "rgb(255, 99, 132)",
                    backgroundColor: "rgba(255, 99, 132, 0.5)",
                    yAxisID: "y1",
                    tension: 0.2,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    type: "linear",
                    display: true,
                    position: "left",
                    title: {
                      display: true,
                      text: "Weight (kg)",
                    },
                  },
                  y1: {
                    type: "linear",
                    display: true,
                    position: "right",
                    title: {
                      display: true,
                      text: "Body Fat (%)",
                    },
                    grid: {
                      drawOnChartArea: false,
                    },
                  },
                },
              }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineCharts className="h-5 w-5 text-primary" />
              Progress Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={dates.reverse().map((date, index) => ({
                    date,
                    weight: weights[index] || null,
                    bodyFat: bodyFats[index] || null,
                  }))}
                  margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    stroke="rgb(75, 192, 192)"
                    label={{
                      value: "Weight (kg)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="rgb(255, 99, 132)"
                    label={{
                      value: "Body Fat (%)",
                      angle: 90,
                      position: "insideRight",
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="weight"
                    stroke="rgb(75, 192, 192)"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                    name="Weight (kg)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="bodyFat"
                    stroke="rgb(255, 99, 132)"
                    strokeWidth={2}
                    name="Body Fat (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Body Fat Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {bodyFatTrend !== null ? (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">
                    {currentTracking?.BodyFatPercentage}%
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    {bodyFatTrend < 0 ? (
                      <>
                        <TrendingDown className="h-4 w-4 text-green-500" />
                        <span className="text-green-500">
                          {Math.abs(bodyFatTrend).toFixed(1)}% decrease
                        </span>
                      </>
                    ) : (
                      <>
                        <TrendingUp className="h-4 w-4 text-red-500" />
                        <span className="text-red-500">
                          {bodyFatTrend.toFixed(1)}% increase
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Previous: {previousTracking?.BodyFatPercentage}%
                </div>
              </div>
            ) : (
              <div className="text-center text-sm text-muted-foreground">
                Not enough data to calculate body fat trend
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Previous Progress Entries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="p-3 text-left font-medium">Date</th>
                  <th className="p-3 text-center font-medium">Weight</th>
                  <th className="p-3 text-center font-medium">Body Fat</th>
                  <th className="p-3 text-center font-medium">Mood</th>
                  <th className="p-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {clientTrackings.slice(0, 5).map((tracking: any) => (
                  <tr
                    key={tracking._id}
                    className={`border-b ${
                      tracking._id === currentTrackingId ? "bg-muted/20" : ""
                    }`}
                  >
                    <td className="p-3 font-medium">
                      {new Date(tracking.Date).toLocaleDateString()}
                      {tracking._id === currentTrackingId && (
                        <Badge variant="outline" className="ml-2">
                          Current
                        </Badge>
                      )}
                    </td>
                    <td className="p-3 text-center">
                      {tracking.Weight || "—"} kg
                    </td>
                    <td className="p-3 text-center">
                      {tracking.BodyFatPercentage || "—"}%
                    </td>
                    <td className="p-3 text-center capitalize">
                      {tracking.Mood || "—"}
                    </td>
                    <td className="p-3 text-right">
                      {tracking._id !== currentTrackingId && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                          <span className="sr-only">View details</span>
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
