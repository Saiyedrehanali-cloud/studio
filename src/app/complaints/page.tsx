
"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  MessageSquare, 
  AlertCircle, 
  Clock, 
  CheckCircle2,
  HelpCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const categories = ["Electrical", "Plumbing", "Cleaning", "Internet", "Mess", "Furniture", "Other"];

export default function ComplaintsPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Complaint Submitted",
        description: "Maintenance team will review your request shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Complaints & Requests</h1>
          <p className="text-muted-foreground mt-1">Report issues or request maintenance for your room.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                New Complaint
              </CardTitle>
              <CardDescription>Be specific to help our team resolve issues faster.</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Issue Category</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="Short summary of the issue" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Detailed Description</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Provide details like room number, specific location of issue, etc." 
                    className="min-h-[150px]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Attachment (Optional)</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-muted-foreground hover:border-primary transition-colors cursor-pointer">
                    <HelpCircle className="w-8 h-8 mb-2 opacity-20" />
                    <p className="text-sm">Click or drag photos to upload</p>
                    <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/30 border-t pt-6">
                <Button type="submit" className="ml-auto gap-2 bg-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Complaint"}
                </Button>
              </CardFooter>
            </form>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded-lg border space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold text-accent border-accent">Internet</Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 2d ago
                    </span>
                  </div>
                  <p className="text-sm font-semibold">Slow WiFi in North Wing</p>
                  <div className="flex items-center gap-1 text-[11px] text-accent">
                    <CheckCircle2 className="w-3 h-3" /> Resolved
                  </div>
                </div>
                <div className="p-3 rounded-lg border space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold text-primary border-primary">Plumbing</Badge>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 5h ago
                    </span>
                  </div>
                  <p className="text-sm font-semibold">Leak in B-204 washroom</p>
                  <div className="flex items-center gap-1 text-[11px] text-primary">
                    <Clock className="w-3 h-3" /> In Progress
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="link" className="w-full text-xs text-muted-foreground">View all tickets</Button>
              </CardFooter>
            </Card>

            <Card className="bg-primary text-white">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Direct Help
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-white/80">
                  For urgent emergencies (fire, major flood), please call the hostel warden immediately.
                </p>
                <p className="mt-4 font-bold">+1 (555) 123-4567</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
