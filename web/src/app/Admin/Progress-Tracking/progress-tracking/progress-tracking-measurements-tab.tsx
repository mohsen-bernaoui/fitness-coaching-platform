import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Ruler, LineChart, ArrowRight } from "lucide-react";

interface ProgressTrackingMeasurementsTabProps {
  tracking: any;
}

export const ProgressTrackingMeasurementsTab: React.FC<
  ProgressTrackingMeasurementsTabProps
> = ({ tracking }) => {
  const bodyMeasurements = tracking.BodyMeasurements ?? {};
  const hasMeasurements =
    bodyMeasurements.Chest ??
    bodyMeasurements.Waist ??
    bodyMeasurements.Hips ??
    bodyMeasurements.Arms ??
    bodyMeasurements.Thighs;

  if (!hasMeasurements) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Measurements Available</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No body measurements were recorded for this progress entry.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-primary" />
            Body Measurements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="chart">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="chart">Chart View</TabsTrigger>
              <TabsTrigger value="table">Table View</TabsTrigger>
            </TabsList>
            <TabsContent value="chart" className="pt-4">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: "Chest", value: bodyMeasurements.Chest ?? 0 },
                      { name: "Waist", value: bodyMeasurements.Waist ?? 0 },
                      { name: "Hips", value: bodyMeasurements.Hips ?? 0 },
                      { name: "Arms", value: bodyMeasurements.Arms ?? 0 },
                      { name: "Thighs", value: bodyMeasurements.Thighs ?? 0 },
                    ]}
                  >
                    <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" />
                    <YAxis
                      label={{
                        value: "Centimeters",
                        angle: -90,
                        position: "insideLeft",
                      }}
                    />
                    <Tooltip />
                    <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
            <TabsContent value="table" className="pt-4">
              <div className="rounded-md border">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="p-3 text-left font-medium">Measurement</th>
                      <th className="p-3 text-left font-medium">Value (cm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bodyMeasurements.Chest && (
                      <tr className="border-b">
                        <td className="p-3">Chest</td>
                        <td className="p-3">{bodyMeasurements.Chest} cm</td>
                      </tr>
                    )}
                    {bodyMeasurements.Waist && (
                      <tr className="border-b">
                        <td className="p-3">Waist</td>
                        <td className="p-3">{bodyMeasurements.Waist} cm</td>
                      </tr>
                    )}
                    {bodyMeasurements.Hips && (
                      <tr className="border-b">
                        <td className="p-3">Hips</td>
                        <td className="p-3">{bodyMeasurements.Hips} cm</td>
                      </tr>
                    )}
                    {bodyMeasurements.Arms && (
                      <tr className="border-b">
                        <td className="p-3">Arms</td>
                        <td className="p-3">{bodyMeasurements.Arms} cm</td>
                      </tr>
                    )}
                    {bodyMeasurements.Thighs && (
                      <tr>
                        <td className="p-3">Thighs</td>
                        <td className="p-3">{bodyMeasurements.Thighs} cm</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-primary" />
              Body Composition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {tracking.Weight && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Weight</span>
                    <span className="font-bold">{tracking.Weight} kg</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{
                        width: `${Math.min(
                          (tracking.Weight / 150) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {tracking.BodyFatPercentage && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Body Fat Percentage
                    </span>
                    <span className="font-bold">
                      {tracking.BodyFatPercentage}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{
                        width: `${Math.min(
                          tracking.BodyFatPercentage * 3,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {tracking.Weight && tracking.BodyFatPercentage && (
                <>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Lean Body Mass
                      </span>
                      <span className="font-bold">
                        {(
                          tracking.Weight *
                          (1 - tracking.BodyFatPercentage / 100)
                        ).toFixed(1)}{" "}
                        kg
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Fat Mass</span>
                      <span className="font-bold">
                        {(
                          tracking.Weight *
                          (tracking.BodyFatPercentage / 100)
                        ).toFixed(1)}{" "}
                        kg
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-primary" />
              Measurement Ratios
            </CardTitle>
          </CardHeader>
          <CardContent>
            {bodyMeasurements.Waist && bodyMeasurements.Hips && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Waist-to-Hip Ratio
                    </span>
                    <span className="font-bold">
                      {(bodyMeasurements.Waist / bodyMeasurements.Hips).toFixed(
                        2
                      )}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Waist-to-hip ratio is a measure of body fat distribution. A
                    lower ratio indicates a healthier fat distribution.
                  </div>
                </div>
              </div>
            )}

            {bodyMeasurements.Chest && bodyMeasurements.Waist && (
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">
                    Chest-to-Waist Ratio
                  </span>
                  <span className="font-bold">
                    {(bodyMeasurements.Chest / bodyMeasurements.Waist).toFixed(
                      2
                    )}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Chest-to-waist ratio is often used to assess upper body
                  proportions. A higher ratio typically indicates a more
                  V-shaped torso.
                </div>
              </div>
            )}

            {!bodyMeasurements.Waist ||
              !bodyMeasurements.Hips ||
              !bodyMeasurements.Chest ||
              (!bodyMeasurements.Arms && (
                <div className="flex h-[100px] items-center justify-center">
                  <p className="text-center text-sm text-muted-foreground">
                    Not enough measurements to calculate ratios
                  </p>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
