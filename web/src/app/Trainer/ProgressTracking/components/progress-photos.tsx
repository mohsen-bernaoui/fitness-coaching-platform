import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProgressPhotosProps {
  photos;
}

export function ProgressPhotos({ photos }: ProgressPhotosProps) {
  if (!photos || photos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Photos</CardTitle>
          <CardDescription>No photos available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  // Get all photos with dates
  const allPhotos = photos
    .filter((entry) => entry.Photos && entry.Photos.length > 0)
    .map((entry) => ({
      date: new Date(entry.Date),
      photos: entry.Photos,
    }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  if (allPhotos.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Photos</CardTitle>
          <CardDescription>No photos available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progress Photos</CardTitle>
        <CardDescription>Client's progress photos over time</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {allPhotos.map((item, index) => (
            <div key={index} className="space-y-2">
              <h3 className="font-medium">
                {item.date.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {item.photos.map((photo, photoIndex) => (
                  <div
                    key={photoIndex}
                    className="relative aspect-square overflow-hidden rounded-md border"
                  >
                    <img
                      src={photo ?? "/placeholder.svg?height=200&width=200"}
                      alt={`Progress photo ${photoIndex + 1}`}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
