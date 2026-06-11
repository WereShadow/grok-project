"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background p-4">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-[30%] -top-[30%] h-[70vh] w-[70vh] rounded-full bg-indigo-500/10 blur-[120px] animate-float" />
        <div className="absolute -right-[20%] bottom-[10%] h-[50vh] w-[50vh] rounded-full bg-purple-500/10 blur-[100px] animate-float animate-delay-300" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Card className="w-[420px] glass-card border-border/30">
          <CardContent className="p-8">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Legacy Wisdom Engine</h1>
                <p className="text-[10px] text-muted-foreground">Enterprise Knowledge Platform</p>
              </div>
            </div>

            <h2 className="text-xl font-semibold text-center mb-1">Welcome back</h2>
            <p className="text-sm text-muted-foreground text-center mb-6">Sign in to your account</p>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input type="email" placeholder="you@company.com" className="pl-9" defaultValue="admin@lwe-platform.io" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium">Password</label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-9 pr-10" defaultValue="password123" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-border" defaultChecked />
                <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25">
                Sign In <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border/50" /></div>
              <div className="relative flex justify-center text-xs"><span className="bg-card px-2 text-muted-foreground">or continue with</span></div>
            </div>

            <Button variant="outline" className="w-full" type="button">
              <Lock className="mr-2 h-4 w-4" /> SSO Login
            </Button>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Don&apos;t have an account?{" "}
              <a href="#" className="text-primary hover:underline">Contact your administrator</a>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
