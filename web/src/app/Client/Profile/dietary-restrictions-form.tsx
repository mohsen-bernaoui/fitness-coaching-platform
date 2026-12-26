import { useState, useEffect } from "react";
import { useClientProfile } from "@/Hooks/Service/Client/Use-Profile";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/Hooks/UI/use-toast";

const DIETARY_PREFERENCES = [
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "pescatarian", label: "Pescatarian" },
  { id: "keto", label: "Ketogenic" },
  { id: "paleo", label: "Paleo" },
  { id: "mediterranean", label: "Mediterranean" },
  { id: "low-carb", label: "Low Carb" },
  { id: "high-protein", label: "High Protein" },
];

const DIETARY_RESTRICTIONS = [
  { id: "gluten-free", label: "Gluten Free" },
  { id: "dairy-free", label: "Dairy Free" },
  { id: "nut-free", label: "Nut Free" },
  { id: "soy-free", label: "Soy Free" },
  { id: "egg-free", label: "Egg Free" },
  { id: "shellfish-free", label: "Shellfish Free" },
  { id: "low-sodium", label: "Low Sodium" },
  { id: "low-sugar", label: "Low Sugar" },
];

export default function DietaryRestrictionsForm({ profileData }) {
  const { updateDietaryRestrictions } = useClientProfile();
  const { toast } = useToast();
  const [preferences, setPreferences] = useState<string[]>([]);
  const [restrictions, setRestrictions] = useState<string[]>([]);

  // Initialize with existing data from profile
  useEffect(() => {
    if (profileData?.Client) {
      if (profileData.Client.DietaryPreferences) {
        setPreferences(profileData.Client.DietaryPreferences);
      }
      if (profileData.Client.Restrictions) {
        setRestrictions(profileData.Client.Restrictions);
      }
    }
  }, [profileData]);

  const handlePreferenceChange = (id: string) => {
    setPreferences((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleRestrictionChange = (id: string) => {
    setRestrictions((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateDietaryRestrictions.mutateAsync({
        DietaryPreferences: preferences,
        Restrictions: restrictions,
      });
      toast({
        title: "Success",
        description: "Dietary information updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update dietary information",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dietary Preferences & Restrictions</CardTitle>
        <CardDescription>
          Set your dietary preferences and any restrictions
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Tabs defaultValue="preferences" className="space-y-4">
            <TabsList>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="restrictions">Restrictions</TabsTrigger>
            </TabsList>

            <TabsContent value="preferences">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DIETARY_PREFERENCES.map((item) => (
                  <div key={item.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`pref-${item.id}`}
                      checked={preferences.includes(item.id)}
                      onCheckedChange={() => handlePreferenceChange(item.id)}
                    />
                    <Label
                      htmlFor={`pref-${item.id}`}
                      className="cursor-pointer"
                    >
                      {item.label}
                    </Label>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="restrictions">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DIETARY_RESTRICTIONS.map((item) => (
                  <div key={item.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`rest-${item.id}`}
                      checked={restrictions.includes(item.id)}
                      onCheckedChange={() => handleRestrictionChange(item.id)}
                    />
                    <Label
                      htmlFor={`rest-${item.id}`}
                      className="cursor-pointer"
                    >
                      {item.label}
                    </Label>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={updateDietaryRestrictions.isLoading}
          >
            {updateDietaryRestrictions.isLoading
              ? "Saving..."
              : "Save Dietary Information"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
