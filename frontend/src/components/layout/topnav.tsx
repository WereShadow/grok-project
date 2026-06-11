"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { notifications } from "@/lib/mock-data";
import {
  Search, Bell, Sun, Moon, Command, ChevronRight,
} from "lucide-react";

const pathLabels: Record<string, string> = {
  "/dashboard": "Executive Dashboard",
  "/knowledge": "Knowledge Explorer",
  "/sessions": "Session Viewer",
  "/expert-clone": "Expert Clone Chat",
  "/training": "Training Center",
  "/interviews": "Interview Agent",
  "/code-intel": "Code Intelligence",
  "/governance": "Governance & Compliance",
  "/settings": "Settings",
};

export function TopNav() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const currentPage = pathname ? pathLabels[pathname] || "Dashboard" : "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/50 bg-background/80 px-6 backdrop-blur-xl">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">LWE</span>
        <ChevronRight className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium">{currentPage}</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search knowledge..."
          className="w-[280px] bg-muted/50 pl-9 pr-12 border-0 focus-visible:ring-1"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">
          <Command className="h-2.5 w-2.5" /> K
        </kbd>
      </div>

      {/* Theme toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="rounded-lg"
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      {/* Notifications */}
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-lg relative"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </Button>

        {showNotifications && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
            <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border bg-card p-4 shadow-xl">
              <h3 className="mb-3 text-sm font-semibold">Notifications</h3>
              <div className="max-h-[300px] space-y-2 overflow-y-auto scrollbar-thin">
                {notifications.slice(0, 5).map((n) => (
                  <div
                    key={n.id}
                    className={cn(
                      "flex gap-3 rounded-lg p-2.5 text-xs transition-colors",
                      !n.read ? "bg-primary/5" : "hover:bg-muted/50"
                    )}
                  >
                    <div className={cn(
                      "mt-0.5 h-2 w-2 shrink-0 rounded-full",
                      n.type === "success" && "bg-emerald-500",
                      n.type === "warning" && "bg-amber-500",
                      n.type === "error" && "bg-rose-500",
                      n.type === "info" && "bg-cyan-500"
                    )} />
                    <div>
                      <p className="font-medium">{n.title}</p>
                      <p className="mt-0.5 text-muted-foreground">{n.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* User */}
      <Avatar fallback="Alex Johnson" size="sm" />
    </header>
  );
}
