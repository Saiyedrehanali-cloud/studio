
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser, useDoc, useFirestore } from "@/firebase";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Bed, 
  CreditCard, 
  Utensils, 
  Activity,
  Calendar,
  AlertCircle,
  Loader2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { doc } from "firebase/firestore";

export default function HomeRedirect() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();

  // Check roles to decide dashboard
  const { data: studentProfile, isLoading: isStudentLoading } = useDoc(
    user ? doc(db, "students", user.uid) : null
  );
  const { data: wardenProfile, isLoading: isWardenLoading } = useDoc(
    user ? doc(db, "wardens", user.uid) : null
  );

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isStudentLoading || isWardenLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  // If warden, redirect to warden dashboard or show warden view
  if (wardenProfile) {
    router.replace("/warden");
    return null;
  }

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {studentProfile?.firstName || "Student"}!
          </h1>
          <p className="text-muted-foreground mt-1">Here's an overview of your hostel life today.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Room Status</CardTitle>
              <Bed className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{studentProfile?.roomNumber || "B-204"}</div>
              <p className="text-xs text-muted-foreground mt-1">Premium Single • North Wing</p>
              <Badge variant="outline" className="mt-3 text-accent border-accent">Occupied</Badge>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Fee</CardTitle>
              <CreditCard className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$450.00</div>
              <p className="text-xs text-muted-foreground mt-1">Due in 5 days</p>
              <Badge variant="destructive" className="mt-3">Unpaid</Badge>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mess Attendance</CardTitle>
              <Utensils className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Present</div>
              <p className="text-xs text-muted-foreground mt-1">Lunch served at 1:00 PM</p>
              <Badge variant="secondary" className="mt-3 bg-accent/10 text-accent hover:bg-accent/20 border-none">Active</Badge>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gate Pass</CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1 Pending</div>
              <p className="text-xs text-muted-foreground mt-1">Weekend leave request</p>
              <Badge variant="outline" className="mt-3">Reviewing</Badge>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Hostel activities and maintenance schedules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg border bg-accent/5">
                <div className="bg-accent text-white p-2 rounded text-center min-w-[50px]">
                  <div className="text-xs uppercase font-bold">Oct</div>
                  <div className="text-lg font-bold leading-none">12</div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Pest Control Service</h4>
                  <p className="text-xs text-muted-foreground">Rooms B-200 to B-250 • 10:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-3 rounded-lg border">
                <div className="bg-primary text-white p-2 rounded text-center min-w-[50px]">
                  <div className="text-xs uppercase font-bold">Oct</div>
                  <div className="text-lg font-bold leading-none">15</div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Hostel Night Dinner</h4>
                  <p className="text-xs text-muted-foreground">Common Area • 7:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Maintenance Usage
              </CardTitle>
              <CardDescription>Your electricity and water usage this month.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Electricity (145/200 Units)</span>
                  <span className="text-muted-foreground">72%</span>
                </div>
                <Progress value={72} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Water (850/1000 Liters)</span>
                  <span className="text-muted-foreground">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <p className="text-xs text-muted-foreground">Tip: Conserve energy to avoid over-limit charges next month!</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
