
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { 
  Bed, 
  Users, 
  Wifi, 
  Wind, 
  Coffee,
  CheckCircle2
} from "lucide-react";

const rooms = [
  {
    id: "premium-single",
    title: "Premium Single",
    image: PlaceHolderImages.find(img => img.id === "room-single")?.imageUrl,
    description: "Private room with study desk and attached washroom.",
    price: 450,
    capacity: 1,
    available: true,
    amenities: ["High-speed WiFi", "Air Conditioning", "Private Bath"]
  },
  {
    id: "standard-double",
    title: "Standard Shared",
    image: PlaceHolderImages.find(img => img.id === "room-double")?.imageUrl,
    description: "Shared room for two students with individual lockers.",
    price: 300,
    capacity: 2,
    available: true,
    amenities: ["WiFi", "Locker", "Shared Balcony"]
  }
];

export default function BookingPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Booking</h1>
          <p className="text-muted-foreground mt-1">Browse and book your preferred hostel accommodation.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden group flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={room.image || "/api/placeholder/800/600"} 
                  alt={room.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-md">
                    ${room.price}/month
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{room.title}</CardTitle>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">x{room.capacity}</span>
                  </div>
                </div>
                <CardDescription>{room.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map(amenity => (
                    <Badge key={amenity} variant="outline" className="flex items-center gap-1">
                      {amenity.includes("WiFi") && <Wifi className="w-3 h-3" />}
                      {amenity.includes("Air") && <Wind className="w-3 h-3" />}
                      {amenity.includes("Locker") && <Coffee className="w-3 h-3" />}
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 border-t pt-6">
                <Button className="w-full bg-accent hover:bg-accent/90" disabled={!room.available}>
                  {room.available ? "Book Now" : "Waitlist Only"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Card className="border-accent/30 bg-accent/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="bg-accent/20 p-3 rounded-full">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Booking Policy</h3>
                <p className="text-sm text-muted-foreground">
                  Room allocations are subject to availability and payment confirmation. 
                  Maintenance deposit of $100 is required for all new bookings.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
