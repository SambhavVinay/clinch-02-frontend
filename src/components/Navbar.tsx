"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button, buttonVariants } from "@/components/ui/button";
import { LogOut, LayoutDashboard, UserCircle } from "lucide-react";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full">
      <div className="container flex h-16 items-center flex-1 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              TaskFlow
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <span className="hidden md:flex items-center text-sm font-medium text-muted-foreground">
                      <UserCircle className="w-5 h-5 mr-2" />
                      {user.username}
                    </span>
                    <Link href="/dashboard" className={buttonVariants({ variant: "ghost", size: "sm" }) + " flex items-center"}>
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                    <Button variant="outline" size="sm" onClick={logout} className="border-red-900/50 hover:bg-red-900/20 hover:text-red-400">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                      Login
                    </Link>
                    <Link href="/register" className={buttonVariants({ size: "sm" }) + " bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md border-0"}>
                      Sign Up
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
