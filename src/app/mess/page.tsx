
"use client";

import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Utensils, 
  Receipt, 
  CalendarClock, 
  Info,
  TrendingUp,
  CreditCard
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MessPage() {
  const [isSkipping, setIsSkipping] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("hostel-mess-skipping");
    if (saved === "true") {
      setIsSkipping(true);
    }
  }, []);

  const handleToggle = (checked: boolean) => {
    setIsSkipping(checked);
    localStorage.setItem("hostel-mess-skipping", String(checked));
    
    toast({
      title: checked ? "Mess Skip Activated" : "Mess Attendance Confirmed",
      description: checked 
        ? "You've marked yourself as absent for today's meals." 
        : "You're scheduled for all meals today.",
      variant: "default",
    });
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mess Management</h1>
          <p className="text-muted-foreground mt-1">Monitor your meals and manage billing details.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden">
            <CardHeader className="bg-primary text-white">
              <CardTitle className="flex items-center gap-2">
                <Utensils className="w-5 h-5" />
                Attendance Toggle
              </CardTitle>
              <CardDescription className="text-white/80">
                Let the warden know if you're skipping meals today.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-dashed border-primary/20">
                <div className="space-y-1">
                  <p className="font-semibold text-lg">Skip Mess Today</p>
                  <p className="text-sm text-muted-foreground">This helps us reduce food waste.</p>
                </div>
                <Switch 
                  checked={isSkipping} 
                  onCheckedChange={handleToggle}
                  className="data-[state=checked]:bg-accent"
                />
              </div>
              
              <div className="mt-6 space-y-4">
                <h4 className="font-medium text-sm flex items-center gap-2">
                  <CalendarClock className="w-4 h-4 text-primary" />
                  Today's Menu
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 rounded border bg-card text-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">Breakfast</span>
                    <span className="text-xs font-medium">Oatmeal & Fruit</span>
                  </div>
                  <div className="p-2 rounded border bg-card text-center ring-2 ring-accent/20">
                    <span className="text-[10px] uppercase font-bold text-accent block">Lunch</span>
                    <span className="text-xs font-medium">Grilled Chicken</span>
                  </div>
                  <div className="p-2 rounded border bg-card text-center">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">Dinner</span>
                    <span className="text-xs font-medium">Veggie Pasta</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t text-xs text-muted-foreground flex gap-2">
              <Info className="w-3.5 h-3.5" />
              Toggle must be set before 8:00 AM for today's deductions.
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-primary" />
                Current Mess Bill
              </CardTitle>
              <CardDescription>Bill cycle: Oct 1 - Oct 31</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Payable</p>
                  <p className="text-3xl font-bold">$124.50</p>
                </div>
                <Badge variant="secondary" className="bg-accent/10 text-accent font-medium hover:bg-accent/20 border-none">
                  Calculated
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Daily Mess Rate</span>
                  <span className="font-medium">$5.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Days (Current)</span>
                  <span className="font-medium">27 Days</span>
                </div>
                <div className="flex justify-between text-sm text-accent">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Skip Rebates (2 days)
                  </span>
                  <span className="font-medium">-$10.50</span>
                </div>
                <div className="pt-3 border-t flex justify-between font-bold">
                  <span>Grand Total</span>
                  <span>$124.50</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full gap-2">
                <CreditCard className="w-4 h-4" />
                Pay Mess Bill
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
