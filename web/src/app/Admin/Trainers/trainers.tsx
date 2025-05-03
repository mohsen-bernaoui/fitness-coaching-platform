import type React from "react";
import { useState } from "react";
import { useGetAllTrainers } from "@/Hooks/Service/Admin/useAdminTrainers";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal, Search, UserCog, Filter, Star } from "lucide-react";

export const TrainersPage: React.FC = () => {
  const { data, isLoading } = useGetAllTrainers();
  const [searchTerm, setSearchTerm] = useState("");

  const trainers = data?.Trainers ?? [];
  const trainerInfos = data?.TrainerInformations ?? [];

  // Combine trainer data with user information
  const trainersWithInfo = trainers.map((trainer) => {
    const trainerInfo = trainerInfos.find(
      (info) => info.User.toString() === trainer.User.toString()
    );
    return {
      ...trainer,
      info: trainerInfo,
    };
  });

  // Filter trainers based on search term
  const filteredTrainers = trainersWithInfo.filter((trainer) => {
    if (!trainer.info) return false;

    const fullName =
      `${trainer.info.FirstName} ${trainer.info.LastName}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Trainers</h1>
          <p className="text-muted-foreground">
            Manage and view all trainers in the system.
          </p>
        </div>
        <Button>
          <UserCog className="mr-2 h-4 w-4" />
          Add New Trainer
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Trainers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search trainers..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="w-full md:w-auto">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Specialty</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Clients</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTrainers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No trainers found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTrainers.map((trainer) => (
                      <TableRow key={trainer._id}>
                        <TableCell className="font-medium">
                          {trainer.info?.FirstName} {trainer.info?.LastName}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {trainer.Specialty ?? "General Fitness"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {trainer.ExperienceYears
                            ? `${trainer.ExperienceYears} years`
                            : "Not specified"}
                        </TableCell>
                        <TableCell>
                          <Badge>{trainer.Clients?.length ?? 0}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Star className="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>
                              {trainer.Rating?.average
                                ? trainer.Rating.average.toFixed(1)
                                : "N/A"}
                            </span>
                            <span className="ml-1 text-xs text-muted-foreground">
                              ({trainer.Rating?.count ?? 0})
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem>View details</DropdownMenuItem>
                              <DropdownMenuItem>Edit trainer</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>View clients</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                Delete trainer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
