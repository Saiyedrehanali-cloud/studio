
"use client";

import { 
  LayoutDashboard, 
  Bed, 
  CreditCard, 
  Utensils, 
  MessageSquare, 
  DoorOpen, 
  ShieldCheck,
  User,
  LogOut,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar";
import { useUser, useAuth, useFirestore, useDoc } from "@/firebase";
import { signOut } from "firebase/auth";
import { doc } from "firebase/firestore";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();

  const { data: wardenProfile } = useDoc(user ? doc(db, "wardens", user.uid) : null);
  const { data: studentProfile } = useDoc(user ? doc(db, "students", user.uid) : null);

  const studentNav = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: Bed, label: "Room Booking", href: "/booking" },
    { icon: CreditCard, label: "Fee Payment", href: "/payments" },
    { icon: Utensils, label: "Mess Management", href: "/mess" },
    { icon: MessageSquare, label: "Complaints", href: "/complaints" },
    { icon: DoorOpen, label: "Gate Pass", href: "/gate-pass" },
    { icon: Sparkles, label: "AI Assistant", href: "/assistant" },
  ];

  const wardenNav = [
    { icon: ShieldCheck, label: "Warden Home", href: "/warden" },
    { icon: Utensils, label: "Mess Oversight", href: "/mess" },
    { icon: MessageSquare, label: "Complaints", href: "/complaints" },
    { icon: DoorOpen, label: "Pass Approvals", href: "/warden/gate-passes" },
  ];

  const navItems = wardenProfile ? wardenNav : studentNav;

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <Sidebar className="text-sidebar-foreground">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">HostelMate</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <SidebarMenuItem key={item.label} className="mb-1">
                <SidebarMenuButton 
                  asChild 
                  isActive={isActive}
                  className={`
                    transition-all duration-200 py-6
                    ${isActive ? 'bg-white/20 text-white font-semibold' : 'text-white/80 hover:bg-white/10 hover:text-white'}
                  `}
                >
                  <Link href={item.href} className="flex items-center gap-3">
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-white/70'}`} />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-6 border-t border-white/10 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-sm">
            <User className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">
              {wardenProfile ? wardenProfile.firstName : studentProfile ? studentProfile.firstName : "User"}
            </span>
            <span className="text-xs text-white/60">
              {wardenProfile ? "Warden" : "Resident Student"}
            </span>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-white/80 hover:bg-white/10 hover:text-white px-2 py-6"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
