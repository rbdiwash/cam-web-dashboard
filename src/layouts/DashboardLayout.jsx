"use client";

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import UserNav from "../components/dashboard/user-nav";
import { MobileNav } from "../components/dashboard/mobile-nav";
import { useAuth } from "../contexts/AuthContext";
import { CricketSidebar } from "../components/cricket-sidebar";
import logo from "../../public/kothar-logo.png";

function DashboardLayout({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  // If no user, redirect to login
  React.useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    <div className="flex min-h-screen flex-col w-full">
      <header className="sticky top-0 z-40 border-b bg-background w-full">
        <div className="flex h-16 items-center justify-between px-4 md:px-6 w-full">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="CAM Youth Association"
                width={40}
                height={40}
              />
              <span className="font-bold text-primary">CAM Dashboard</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <UserNav />
            <MobileNav />
          </div>
        </div>
      </header>
      <div className="flex flex-1 w-full">
        <CricketSidebar />
        <main className="flex flex-1 flex-col p-4">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
