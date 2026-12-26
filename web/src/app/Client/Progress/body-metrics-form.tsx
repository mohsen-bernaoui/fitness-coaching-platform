

import { useState } from "react";
import { useClientProgress } from "@/Hooks/Service/Client/Use-ClientProgress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function BodyMetricsForm() {
  const { logBodyMetrics } = useClientProgress();
  const [metrics, setMetrics] = useState({
    Weight: "",
    BodyFatPercentage: "",
    BodyMeasurements: {
      Chest: "",
      Waist: "",
      Hips: "",
      Arms: "",
      Thighs: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setMetrics((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setMetrics((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Convert string values to numbers
    const formattedMetrics = {
      Weight: Number.parseFloat(metrics.Weight) || 0,
      BodyFatPercentage: Number.parseFloat(metrics.BodyFatPercentage) || 0,
      BodyMeasurements: {
        Chest: Number.parseFloat(metrics.BodyMeasurements.Chest) || 0,
        Waist: Number.parseFloat(metrics.BodyMeasurements.Waist) || 0,
        Hips: Number.parseFloat(metrics.BodyMeasurements.Hips) || 0,
        Arms: Number.parseFloat(metrics.BodyMeasurements.Arms) || 0,
        Thighs: Number.parseFloat(metrics.BodyMeasurements.Thighs) || 0,
      },
    };

    logBodyMetrics.mutate(formattedMetrics);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Body Metrics</CardTitle>
        <CardDescription>
          Track your weight and body measurements
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                name="Weight"
                type="number"
                step="0.1"
                placeholder="Enter your weight"
                value={metrics.Weight}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bodyFat">Body Fat (%)</Label>
              <Input
                id="bodyFat"
                name="BodyFatPercentage"
                type="number"
                step="0.1"
                placeholder="Enter your body fat percentage"
                value={metrics.BodyFatPercentage}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-2">Body Measurements (cm)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="chest">Chest</Label>
                <Input
                  id="chest"
                  name="BodyMeasurements.Chest"
                  type="number"
                  step="0.1"
                  placeholder="Chest"
                  value={metrics.BodyMeasurements.Chest}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="waist">Waist</Label>
                <Input
                  id="waist"
                  name="BodyMeasurements.Waist"
                  type="number"
                  step="0.1"
                  placeholder="Waist"
                  value={metrics.BodyMeasurements.Waist}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hips">Hips</Label>
                <Input
                  id="hips"
                  name="BodyMeasurements.Hips"
                  type="number"
                  step="0.1"
                  placeholder="Hips"
                  value={metrics.BodyMeasurements.Hips}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="arms">Arms</Label>
                <Input
                  id="arms"
                  name="BodyMeasurements.Arms"
                  type="number"
                  step="0.1"
                  placeholder="Arms"
                  value={metrics.BodyMeasurements.Arms}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="thighs">Thighs</Label>
                <Input
                  id="thighs"
                  name="BodyMeasurements.Thighs"
                  type="number"
                  step="0.1"
                  placeholder="Thighs"
                  value={metrics.BodyMeasurements.Thighs}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={logBodyMetrics.isLoading}
          >
            {logBodyMetrics.isLoading ? "Saving..." : "Save Metrics"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
