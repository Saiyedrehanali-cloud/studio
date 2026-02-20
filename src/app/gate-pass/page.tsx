
"use client";

import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Clock, MapPin, Plus, FileText } from "lucide-react";

type GatePass = {
  id: string;
  reason: string;
  destination: string;
  date: string;
  timeOut: string;
  timeIn: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

export default function GatePassPage() {
  const [passes, setPasses] = useState<GatePass[]>([]);
  const [reason, setReason] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [timeOut, setTimeOut] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("hostel-gate-passes");
    if (saved) {
      setPasses(JSON.parse(saved));
    }
  }, []);

  const saveToLocal = (newPasses: GatePass[]) => {
    localStorage.setItem("hostel-gate-passes", JSON.stringify(newPasses));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || !destination || !date || !timeOut || !timeIn) {
      toast({ title: "Error", description: "Please fill all fields", variant: "destructive" });
      return;
    }

    const newPass: GatePass = {
      id: Math.random().toString(36).substr(2, 9),
      reason,
      destination,
      date,
      timeOut,
      timeIn,
      status: 'Pending',
    };

    const updated = [newPass, ...passes];
    setPasses(updated);
    saveToLocal(updated);
    
    // Reset
    setReason("");
    setDestination("");
    setDate("");
    setTimeOut("");
    setTimeIn("");

    toast({ title: "Success", description: "Gate pass request submitted!" });
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gate Pass Requests</h1>
          <p className="text-muted-foreground mt-1">Request digital permission to leave the hostel premises.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                New Request
              </CardTitle>
              <CardDescription>Fill in your details for warden approval.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="destination" 
                      placeholder="e.g. Home, Library" 
                      className="pl-9"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="date" 
                      type="date" 
                      className="pl-9"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="out">Out Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="out" 
                        type="time" 
                        className="pl-9"
                        value={timeOut}
                        onChange={(e) => setTimeOut(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="in">In Time</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input 
                        id="in" 
                        type="time" 
                        className="pl-9"
                        value={timeIn}
                        onChange={(e) => setTimeIn(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Leave</Label>
                  <Textarea 
                    id="reason" 
                    placeholder="Brief description..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full bg-accent hover:bg-accent/90">Submit Request</Button>
              </CardFooter>
            </form>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Previous Requests
              </CardTitle>
              <CardDescription>Status of your recent gate pass submissions.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Times</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {passes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No requests found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    passes.map((pass) => (
                      <TableRow key={pass.id}>
                        <TableCell className="font-medium">{pass.date}</TableCell>
                        <TableCell>{pass.destination}</TableCell>
                        <TableCell>
                          <span className="text-xs text-muted-foreground">Out: {pass.timeOut}</span>
                          <br />
                          <span className="text-xs text-muted-foreground">In: {pass.timeIn}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            pass.status === 'Approved' ? 'secondary' : 
                            pass.status === 'Rejected' ? 'destructive' : 'outline'
                          } className={pass.status === 'Approved' ? 'bg-accent/10 text-accent border-none' : ''}>
                            {pass.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
