
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  History, 
  Download, 
  AlertCircle,
  Banknote,
  ShieldCheck
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

const paymentHistory = [
  { id: "TX-9081", date: "Sep 05, 2023", type: "Room Fee", amount: 450, status: "Success" },
  { id: "TX-8922", date: "Sep 02, 2023", type: "Mess Bill", amount: 135, status: "Success" },
  { id: "TX-7761", date: "Aug 04, 2023", type: "Room Fee", amount: 450, status: "Success" },
];

export default function PaymentsPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Fee Payment</h1>
            <p className="text-muted-foreground mt-1">Manage your hostel fees and transaction history.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <History className="w-4 h-4" />
            Full History
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="relative overflow-hidden border-destructive/20 bg-destructive/5">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Banknote className="w-24 h-24" />
            </div>
            <CardHeader>
              <CardTitle className="text-destructive flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Outstanding Dues
              </CardTitle>
              <CardDescription>Payment deadline: Oct 10, 2023</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-destructive/10">
                  <span className="font-medium">Monthly Room Fee</span>
                  <span className="font-bold">$450.00</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-destructive/10">
                  <span className="font-medium">Mess Bill (Pending)</span>
                  <span className="font-bold">$124.50</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold">Total Amount Due</span>
                  <span className="text-2xl font-bold text-destructive">$574.50</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="gap-4">
              <Button className="flex-1 bg-destructive hover:bg-destructive/90">Pay Now</Button>
              <Button variant="outline" className="flex-1">Request Extension</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-accent" />
                Payment Methods
              </CardTitle>
              <CardDescription>Safe and secure transactions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded shadow-sm border">
                    <CreditCard className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/25</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-accent/10 text-accent border-none">Primary</Badge>
              </div>
              <Button variant="ghost" className="w-full border-dashed border-2 text-muted-foreground hover:text-primary">
                + Add New Payment Method
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Download receipts for your records.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                    <TableCell>{tx.date}</TableCell>
                    <TableCell>{tx.type}</TableCell>
                    <TableCell className="font-semibold">${tx.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-accent border-accent bg-accent/5">
                        {tx.status}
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
