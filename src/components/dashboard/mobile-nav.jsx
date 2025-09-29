"use client";

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu, X } from "lucide-react";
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
  BirdIcon as Cricket,
} from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const routes = [
    { title: "Dashboard", href: "/dashboard", icon: BarChart },
    { title: "Teams", href: "/dashboard/teams", icon: Users },
    { title: "Tournaments", href: "/dashboard/tournaments", icon: Trophy },
    { title: "Players", href: "/dashboard/players", icon: Users },
    { title: "Fixtures", href: "/dashboard/fixtures", icon: Calendar },
    { title: "Posts", href: "/dashboard/posts", icon: FileText },
    { title: "Sponsors", href: "/dashboard/sponsors", icon: DollarSign },
    { title: "Voting Polls", href: "/dashboard/voting", icon: Vote },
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
    { title: "Scorecards", href: "/dashboard/scorecards", icon: Clipboard },
    { title: "Points Table", href: "/dashboard/points", icon: BarChart2 },
    { title: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b">
            <Cricket className="h-8 w-8 text-blue-600" />
            <span className="font-bold text-xl text-gray-900">
              Cricket Manager
            </span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Navigation
            </div>
            {routes.map((route) => {
              const isActive = location.pathname === route.href;
              return (
                <Link
                  key={route.href}
                  to={route.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <route.icon className="h-5 w-5" />
                  <span>{route.title}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <div className="text-xs text-gray-500 text-center">
              © 2025 CAM Youth Association
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
