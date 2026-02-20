
"use client";

import { 
  LayoutDashboard, 
  Bed, 
  CreditCard, 
  Utensils, 
  MessageSquare, 
  DoorOpen, 
  ShieldCheck,
  User
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Bed, label: "Room Booking", href: "/booking" },
  { icon: CreditCard, label: "Fee Payment", href: "/payments" },
  { icon: Utensils, label: "Mess Management", href: "/mess" },
  { icon: MessageSquare, label: "Complaints", href: "/complaints" },
  { icon: DoorOpen, label: "Gate Pass", href: "/gate-pass" },
  { icon: ShieldCheck, label: "Warden Dashboard", href: "/warden" },
];

export function AppSidebar() {
  const pathname = usePathname();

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
      <SidebarFooter className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <User className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">John Doe</span>
            <span className="text-xs text-white/60">Resident Student</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
