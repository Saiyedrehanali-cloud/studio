
"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock, Search, MapPin } from "lucide-react";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collectionGroup, query, where, doc, updateDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function WardenGatePassesPage() {
  const { db } = useUser();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  const passesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collectionGroup(db, "gatePassRequests"),
      where("hostelId", "==", "hostel-1") // Mock hostel ID for warden
    );
  }, [db]);

  const { data: passes = [], isLoading } = useCollection(passesQuery);

  const handleStatusUpdate = async (pass: any, status: 'Approved' | 'Rejected') => {
    if (!db) return;
    const passRef = doc(db, "students", pass.studentId, "gatePassRequests", pass.id);
    
    try {
      await updateDoc(passRef, {
        status,
        approvalDate: new Date().toISOString(),
        approvedByWardenId: "warden-1" // Mock
      });
      toast({ title: `Pass ${status}`, description: `The gate pass has been marked as ${status.toLowerCase()}.` });
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const filteredPasses = passes.filter(p => 
    p.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gate Pass Approval Portal</h1>
            <p className="text-muted-foreground mt-1">Review and manage student leave requests.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search destinations..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Card className="shadow-lg border-primary/10">
          <CardHeader>
            <CardTitle>Incoming Requests</CardTitle>
            <CardDescription>All pending and historical requests for your hostel.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Student</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Dates & Times</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10">
                      <div className="flex items-center justify-center gap-2">
                        <Clock className="w-5 h-5 animate-spin text-primary" />
                        <span>Loading requests...</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredPasses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                      No gate pass requests found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPasses.map((pass) => (
                    <TableRow key={pass.id} className="hover:bg-muted/20 transition-colors">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold">Student {pass.studentId.slice(0, 5)}</span>
                          <span className="text-[10px] text-muted-foreground uppercase">ID: {pass.studentId.slice(-4)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-sm">
                          <MapPin className="w-3.5 h-3.5 text-accent" />
                          {pass.destination}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col text-xs">
                          <span className="font-medium">{new Date(pass.departureDate).toLocaleDateString()}</span>
                          <span className="text-muted-foreground">
                            {new Date(pass.departureDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - 
                            {new Date(pass.returnDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[150px] truncate text-xs italic">"{pass.reason}"</TableCell>
                      <TableCell>
                        <Badge variant={
                          pass.status === 'Approved' ? 'secondary' : 
                          pass.status === 'Rejected' ? 'destructive' : 'outline'
                        } className={pass.status === 'Approved' ? 'bg-accent/10 text-accent border-none' : ''}>
                          {pass.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {pass.status === 'Pending' && (
                          <div className="flex justify-end gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 p-0 text-accent border-accent/20 hover:bg-accent/10"
                              onClick={() => handleStatusUpdate(pass, 'Approved')}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-8 w-8 p-0 text-destructive border-destructive/20 hover:bg-destructive/10"
                              onClick={() => handleStatusUpdate(pass, 'Rejected')}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </div>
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
    </DashboardShell>
  );
}
