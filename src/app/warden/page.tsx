
"use client";

import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  UtensilsCrossed, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2,
  AlertTriangle,
  UserCheck
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function WardenDashboard() {
  const [skippingCount, setSkippingCount] = useState(0);
  const totalStudents = 120; // Mock total

  useEffect(() => {
    // In a real app, this would fetch from a database.
    // Here we check if the current user is skipping to simulate the real-time effect.
    const isCurrentUserSkipping = localStorage.getItem("hostel-mess-skipping") === "true";
    
    // Seed some random data + our current user status
    const mockOthersSkipping = 14; 
    setSkippingCount(mockOthersSkipping + (isCurrentUserSkipping ? 1 : 0));
  }, []);

  const attendingCount = totalStudents - skippingCount;
  const attendancePercentage = Math.round((attendingCount / totalStudents) * 100);

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Warden Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of hostel facilities and residents.</p>
          </div>
          <Badge className="bg-accent hover:bg-accent/90">
            <Clock className="w-3.5 h-3.5 mr-1" />
            Live Updates
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Residents</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalStudents}</div>
              <p className="text-xs text-muted-foreground mt-1">+2 arrivals today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mess Attendance</CardTitle>
              <UserCheck className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{attendingCount}</div>
              <p className="text-xs text-muted-foreground mt-1">{attendancePercentage}% capacity expected</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skipping Mess</CardTitle>
              <UtensilsCrossed className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{skippingCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Based on student input</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Gate passes & Complaints</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Kitchen Efficiency</CardTitle>
              <CardDescription>Portion control based on student attendance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Wastage Reduction</span>
                  <span className="text-accent font-bold">15% saved</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div className="rounded-lg bg-accent/5 p-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="bg-accent p-2 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Warden's Note</p>
                    <p className="text-xs text-muted-foreground">Kitchen staff has been notified to prepare {attendingCount} portions for lunch.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security Overview</CardTitle>
              <CardDescription>Resident movements tracking.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">JD</div>
                    <div className="text-sm">
                      <p className="font-medium">John Doe</p>
                      <p className="text-xs text-muted-foreground">Gate Pass Requested</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">AS</div>
                    <div className="text-sm">
                      <p className="font-medium">Alice Smith</p>
                      <p className="text-xs text-muted-foreground">Checked In • 8:45 AM</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
