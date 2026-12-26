import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  UserCog,
  Dumbbell,
  Utensils,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  useGetPlatformStats,
  useGetUserGrowth,
  useGetTrainerPerformance,
  useGetClientProgressMetrics,
} from "@/Hooks/Service/Admin/useAdminAnalytics";
import { StatsCard } from "./stats-card";
import { UserGrowthChart } from "./user-growth-chart";
import { TrainerPerformanceTable } from "./trainer-performance-table";
import { ClientProgressTable } from "./client-progress-table";

export const Dashboard: React.FC = () => {
  const { data: platformStats, isLoading: isLoadingStats } =
    useGetPlatformStats();
  const { data: userGrowth, isLoading: isLoadingUserGrowth } =
    useGetUserGrowth();
  const { data: trainerPerformance, isLoading: isLoadingTrainerPerformance } =
    useGetTrainerPerformance();
  const { data: clientProgress, isLoading: isLoadingClientProgress } =
    useGetClientProgressMetrics();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your fitness platform statistics and performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={platformStats?.stats?.totalUsers ?? 0}
          icon={<Users className="h-5 w-5 text-muted-foreground" />}
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Total Trainers"
          value={platformStats?.stats?.totalTrainers ?? 0}
          icon={<UserCog className="h-5 w-5 text-muted-foreground" />}
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Workout Plans"
          value={platformStats?.stats?.totalWorkoutPlans ?? 0}
          icon={<Dumbbell className="h-5 w-5 text-muted-foreground" />}
          isLoading={isLoadingStats}
        />
        <StatsCard
          title="Meal Plans"
          value={platformStats?.stats?.totalMealPlans ?? 0}
          icon={<Utensils className="h-5 w-5 text-muted-foreground" />}
          isLoading={isLoadingStats}
        />
      </div>

      <Tabs defaultValue="growth">
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="growth">User Growth</TabsTrigger>
          <TabsTrigger value="trainers">Trainer Performance</TabsTrigger>
          <TabsTrigger value="clients">Client Progress</TabsTrigger>
        </TabsList>
        <TabsContent value="growth" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                User Growth Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <UserGrowthChart
                data={userGrowth?.userGrowth ?? []}
                isLoading={isLoadingUserGrowth}
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="trainers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCog className="h-5 w-5" />
                Trainer Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <TrainerPerformanceTable
                data={trainerPerformance?.trainerPerformance ?? []}
                isLoading={isLoadingTrainerPerformance}
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="clients" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Client Progress Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ClientProgressTable
                data={clientProgress?.clientProgressMetrics ?? []}
                isLoading={isLoadingClientProgress}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
