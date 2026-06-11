"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/primitives";
import {
  dashboardMetrics, captureTimeline, techCoverage, retirementTimeline,
  recentSessions, activityFeed, notifications,
} from "@/lib/mock-data";
import { formatDuration, formatRelativeTime } from "@/lib/utils";
import {
  TrendingUp, TrendingDown, Users, BookOpen, Brain, AlertTriangle,
  Activity, Clock, Video, Mic, Monitor, Terminal,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const sessionTypeIcons: Record<string, React.ReactNode> = {
  screen: <Monitor className="h-4 w-4" />,
  video: <Video className="h-4 w-4" />,
  audio: <Mic className="h-4 w-4" />,
  meeting: <Users className="h-4 w-4" />,
  terminal: <Terminal className="h-4 w-4" />,
};

const statusColors: Record<string, string> = {
  completed: "success",
  processing: "warning",
  recording: "info",
  failed: "destructive",
};

export default function DashboardPage() {
  const metrics = [
    {
      title: "Knowledge Capture Rate",
      value: `${dashboardMetrics.captureRate}%`,
      trend: dashboardMetrics.captureRateTrend,
      icon: Brain,
      color: "from-indigo-500 to-purple-600",
      description: "Sessions captured this month",
    },
    {
      title: "Expert Coverage",
      value: `${dashboardMetrics.expertCoverage}%`,
      trend: dashboardMetrics.expertCoverageTrend,
      icon: Users,
      color: "from-emerald-500 to-teal-600",
      description: "Knowledge areas covered",
    },
    {
      title: "Retirement Risk",
      value: `${dashboardMetrics.retirementRiskCount}`,
      trend: -3,
      icon: AlertTriangle,
      color: "from-amber-500 to-orange-600",
      description: "Experts retiring in 12 months",
    },
    {
      title: "Knowledge Health",
      value: `${dashboardMetrics.knowledgeHealthScore}/10`,
      trend: dashboardMetrics.knowledgeHealthTrend,
      icon: Activity,
      color: "from-cyan-500 to-blue-600",
      description: "Overall knowledge quality",
    },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const isPositive = metric.trend > 0;
          return (
            <motion.div key={metric.title} variants={item}>
              <Card className="relative overflow-hidden hover:glow-sm transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{metric.title}</p>
                      <p className="mt-2 text-3xl font-bold">{metric.value}</p>
                      <div className="mt-1 flex items-center gap-1">
                        {isPositive ? (
                          <TrendingUp className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-rose-500" />
                        )}
                        <span className={`text-xs font-medium ${isPositive ? "text-emerald-500" : "text-rose-500"}`}>
                          {Math.abs(metric.trend)}%
                        </span>
                        <span className="text-xs text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${metric.color} shadow-lg`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">{metric.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Capture Timeline */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Knowledge Capture Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={captureTimeline}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Area type="monotone" dataKey="previous" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorPrev)" name="Last Year" />
                  <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" name="This Year" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Technology Coverage */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Expert Coverage by Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={techCoverage} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis type="category" dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} width={70} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                    formatter={(value: number) => [`${value}%`, "Coverage"]}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {techCoverage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value >= 75 ? "#10b981" : entry.value >= 50 ? "#f59e0b" : "#f43f5e"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Sessions */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Capture Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentSessions.slice(0, 6).map((session) => (
                  <div key={session.id} className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50">
                    <Avatar fallback={session.expertName} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium">{session.title}</p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{session.expertName}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          {sessionTypeIcons[session.sessionType]}
                          {session.sessionType}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDuration(session.durationSeconds)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="hidden sm:flex gap-1">
                        {session.technologies.slice(0, 2).map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-[10px]">{tech}</Badge>
                        ))}
                      </div>
                      <Badge variant={statusColors[session.status] as "success" | "warning" | "info" | "destructive"}>
                        {session.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Activity Feed */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Activity Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[350px] pr-2">
                <div className="space-y-4">
                  {activityFeed.map((event) => (
                    <div key={event.id} className="flex gap-3">
                      <div className="relative mt-1">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <div className="absolute left-[3px] top-3 h-full w-[2px] bg-border" />
                      </div>
                      <div>
                        <p className="text-sm">
                          <span className="font-medium">{event.user}</span>{" "}
                          <span className="text-muted-foreground">{event.action}</span>{" "}
                          <span className="font-medium">{event.target}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {formatRelativeTime(event.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Retirement Risk */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Retirement Risk Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={retirementTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value: number) => [value, "Experts Retiring"]}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                  {retirementTimeline.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value >= 12 ? "#f43f5e" : entry.value >= 8 ? "#f59e0b" : "#10b981"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
