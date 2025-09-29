"use client";

import {
  BarChart,
  Users,
  Trophy,
  Calendar,
  FileText,
  DollarSign,
  Vote,
  UserCheck,
  RefreshCw,
  Clipboard,
  BarChart2,
  Settings,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import { useNavigation } from "react-router-dom";

export function DashboardNav() {
  const navigation = useNavigation();

  const routes = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: BarChart,
    },
    {
      title: "Teams",
      href: "/dashboard/teams",
      icon: Users,
    },
    {
      title: "Tournaments",
      href: "/dashboard/tournaments",
      icon: Trophy,
    },
    {
      title: "Players",
      href: "/dashboard/players",
      icon: Users,
    },
    {
      title: "Fixtures",
      href: "/dashboard/fixtures",
      icon: Calendar,
    },
    {
      title: "Posts",
      href: "/dashboard/posts",
      icon: FileText,
    },
    {
      title: "Sponsors",
      href: "/dashboard/sponsors",
      icon: DollarSign,
    },
    {
      title: "Voting Polls",
      href: "/dashboard/voting",
      icon: Vote,
    },
    {
      title: "Player Verification",
      href: "/dashboard/verification",
      icon: UserCheck,
    },
    {
      title: "Player Transfers",
      href: "/dashboard/transfers",
      icon: RefreshCw,
    },
    {
      title: "Scorecards",
      href: "/dashboard/scorecards",
      icon: Clipboard,
    },
    {
      title: "Points Table",
      href: "/dashboard/points",
      icon: BarChart2,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      submenu: [
        {
          title: "Change Password",
          href: "/dashboard/settings?tab=change-password",
        },
        {
          title: "Create Admin",
          href: "/dashboard/settings?tab=create-admin",
        },
        {
          title: "Reset Password",
          href: "/dashboard/settings?tab=reset-password",
        },
      ],
    },
  ];

  return (
    <div className="w-full">
      <SidebarGroup>
        <SidebarGroupLabel>Navigation</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {routes.map((route) => (
              <SidebarMenuItem key={route.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === route.href}
                  tooltip={route.title}
                >
                  <Link href={route.href}>
                    <route.icon className="h-4 w-4" />
                    <span>{route.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </div>
  );
}
