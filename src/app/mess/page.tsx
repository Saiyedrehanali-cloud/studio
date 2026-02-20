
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
  CreditCard,
  History,
  Download
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";

export default function MessPage() {
  const [isSkipping, setIsSkipping] = useState(false);
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();

  // Fetch mess bill history (old transactions)
  const messBillsQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "students", user.uid, "messBills"),
      orderBy("dueDate", "desc"),
      limit(5)
    );
  }, [db, user]);

  const { data: bills, isLoading } = useCollection(messBillsQuery);

  // Mock bills if none found for prototype
  const mockBills = [
    { id: "MB-102", billingPeriod: "September 2023", totalAmount: 145.00, dueDate: "2023-10-05", isPaid: true },
    { id: "MB-099", billingPeriod: "August 2023", totalAmount: 130.50, dueDate: "2023-09-05", isPaid: true },
  ];

  const displayBills = bills && bills.length > 0 ? bills : mockBills;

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

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Mess Transaction History
            </CardTitle>
            <CardDescription>View and download your old mess bills.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill ID</TableHead>
                  <TableHead>Billing Period</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayBills.map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell className="font-mono text-xs">{bill.id}</TableCell>
                    <TableCell className="font-medium">{bill.billingPeriod}</TableCell>
                    <TableCell>${Number(bill.totalAmount).toFixed(2)}</TableCell>
                    <TableCell>{bill.dueDate}</TableCell>
                    <TableCell>
                      <Badge variant={bill.isPaid ? "secondary" : "destructive"} className={bill.isPaid ? "bg-accent/10 text-accent border-none" : ""}>
                        {bill.isPaid ? "Paid" : "Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Download className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
