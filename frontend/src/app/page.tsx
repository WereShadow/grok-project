"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Brain, Video, Bot, GraduationCap, Code2, Shield,
  Search, MessageSquare, ArrowRight, Sparkles, Zap, Globe,
} from "lucide-react";

const features = [
  { icon: Video, title: "Multi-Modal Capture", description: "Record screen, audio, video, and terminal sessions with real-time transcription and code synchronization.", color: "from-indigo-500 to-blue-600" },
  { icon: MessageSquare, title: "AI Interview Agent", description: "Intelligent interviewer that extracts tacit knowledge through dynamic, context-aware questioning.", color: "from-purple-500 to-pink-600" },
  { icon: Code2, title: "Legacy Code Intelligence", description: "Analyze COBOL, JCL, RPG, PL/I, and Fortran with dependency mapping and business rule extraction.", color: "from-cyan-500 to-teal-600" },
  { icon: Search, title: "Knowledge Graph & RAG", description: "Neo4j-powered knowledge graph with semantic search, citations, and confidence scoring.", color: "from-amber-500 to-orange-600" },
  { icon: Bot, title: "Expert Clone System", description: "Digital avatars trained on individual expert knowledge that answer questions with source citations.", color: "from-emerald-500 to-green-600" },
  { icon: GraduationCap, title: "Training Simulator", description: "Simulated production failures and historical incident replay with guided troubleshooting.", color: "from-rose-500 to-red-600" },
];

const stats = [
  { value: "500K+", label: "Lines Analyzed" },
  { value: "200+", label: "Experts Captured" },
  { value: "99.9%", label: "Knowledge Retention" },
  { value: "50+", label: "Organizations" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-[20%] -top-[40%] h-[80vh] w-[80vh] rounded-full bg-indigo-500/10 blur-[120px] animate-float" />
        <div className="absolute -right-[20%] top-[20%] h-[60vh] w-[60vh] rounded-full bg-purple-500/10 blur-[120px] animate-float animate-delay-200" />
        <div className="absolute -bottom-[20%] left-[30%] h-[50vh] w-[50vh] rounded-full bg-cyan-500/8 blur-[100px] animate-float animate-delay-400" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">Legacy Wisdom Engine</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">Dashboard</Button>
          </Link>
          <Link href="/login">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25">
              Get Started <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center px-6 pt-20 pb-16 text-center lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400">
            <Sparkles className="h-4 w-4" />
            AI-Powered Knowledge Preservation Platform
          </div>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Preserve Legacy Knowledge{" "}
            <span className="gradient-text">Before It&apos;s Lost</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Capture decades of tribal knowledge from retiring experts on COBOL, Mainframes, JCL, RPG, and legacy systems.
            Transform undocumented expertise into searchable, executable organizational intelligence.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-xl shadow-indigo-500/25 text-base px-8">
                <Zap className="mr-2 h-5 w-5" /> Launch Dashboard
              </Button>
            </Link>
            <Link href="/expert-clone">
              <Button size="lg" variant="outline" className="text-base px-8 border-border/50">
                <Bot className="mr-2 h-5 w-5" /> Try Expert Clone
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-6 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto grid max-w-4xl grid-cols-2 gap-6 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="glass-card rounded-xl p-6 text-center"
            >
              <div className="text-3xl font-bold gradient-text sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Everything You Need to{" "}
              <span className="gradient-text">Preserve Expertise</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              A comprehensive platform with nine integrated modules designed for enterprise-scale knowledge management.
            </p>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={item}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group glass-card rounded-xl p-6 hover:glow-sm transition-all duration-300"
                >
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 pb-24">
        <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10 p-12 text-center backdrop-blur-xl">
          <Globe className="mx-auto mb-4 h-10 w-10 text-indigo-400" />
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            Ready to Preserve Your Organization&apos;s Wisdom?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Don&apos;t let decades of critical knowledge walk out the door.
            Start capturing today.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-xl shadow-indigo-500/25 px-10 text-base">
              Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-indigo-500" />
            <span className="text-sm font-semibold">Legacy Wisdom Engine</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 LWE Platform. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
