
"use client";

import { useState } from "react";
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
import { Calendar, Clock, MapPin, Plus, FileText, QrCode } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, serverTimestamp, setDoc, query, orderBy } from "firebase/firestore";
import { QRCodeSVG } from "qrcode.react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function GatePassPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const [reason, setReason] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [timeOut, setTimeOut] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passesQuery = useMemoFirebase(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "students", user.uid, "gatePassRequests"),
      orderBy("requestDate", "desc")
    );
  }, [db, user]);

  const { data: passes = [] } = useCollection(passesQuery);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !db) return;
    
    if (!reason || !destination || !date || !timeOut || !timeIn) {
      toast({ title: "Error", description: "Please fill all fields", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    const requestId = Math.random().toString(36).substr(2, 9);
    const passRef = doc(db, "students", user.uid, "gatePassRequests", requestId);

    try {
      await setDoc(passRef, {
        id: requestId,
        studentId: user.uid,
        reason,
        destination,
        departureDate: `${date}T${timeOut}`,
        returnDate: `${date}T${timeIn}`,
        requestDate: new Date().toISOString(),
        status: 'Pending',
        hostelId: "hostel-1" // Mock
      });

      setReason("");
      setDestination("");
      setDate("");
      setTimeOut("");
      setTimeIn("");
      toast({ title: "Success", description: "Gate pass request submitted!" });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gate Pass Requests</h1>
          <p className="text-muted-foreground mt-1">Request digital permission to leave the hostel premises.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1 shadow-md">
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
                <Button type="submit" disabled={isSubmitting} className="w-full bg-accent hover:bg-accent/90">
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              </CardFooter>
            </form>
          </Card>

          <Card className="lg:col-span-2 shadow-md">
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
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {passes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No requests found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    passes.map((pass) => (
                      <TableRow key={pass.id}>
                        <TableCell className="font-medium">
                          {new Date(pass.departureDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>{pass.destination}</TableCell>
                        <TableCell>
                          <div className="flex flex-col text-xs text-muted-foreground">
                            <span>Out: {new Date(pass.departureDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            <span>In: {new Date(pass.returnDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            pass.status === 'Approved' ? 'secondary' : 
                            pass.status === 'Rejected' ? 'destructive' : 'outline'
                          } className={pass.status === 'Approved' ? 'bg-accent/10 text-accent border-none' : ''}>
                            {pass.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {pass.status === 'Approved' && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-accent hover:text-accent hover:bg-accent/10">
                                  <QrCode className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                  <DialogTitle className="text-center">Your QR Gate Pass</DialogTitle>
                                </DialogHeader>
                                <div className="flex flex-col items-center justify-center p-6 space-y-4">
                                  <div className="p-4 bg-white rounded-xl shadow-inner">
                                    <QRCodeSVG value={`PASS_ID:${pass.id}|STUDENT:${user?.uid}`} size={200} />
                                  </div>
                                  <div className="text-center space-y-1">
                                    <p className="font-bold text-lg">{pass.destination}</p>
                                    <p className="text-sm text-muted-foreground">Scan at the security gate upon exit/entry.</p>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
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
