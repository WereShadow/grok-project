"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/primitives";
import { auditLogs, complianceRecords, knowledgeValidations } from "@/lib/mock-data";
import { formatDate, formatRelativeTime } from "@/lib/utils";
import {
  Shield, Search, Download, CheckCircle2, XCircle, AlertTriangle,
  Clock, Filter, Eye, ThumbsUp, ThumbsDown, Users,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const severityColors = { info: "text-cyan-500", warning: "text-amber-500", critical: "text-rose-500" };

const frameworkData = (framework: string) => {
  const records = complianceRecords.filter((r) => r.framework === framework);
  const compliant = records.filter((r) => r.status === "compliant").length;
  const inProgress = records.filter((r) => r.status === "in_progress").length;
  const nonCompliant = records.filter((r) => r.status === "non_compliant").length;
  return [
    { name: "Compliant", value: compliant, color: "#10b981" },
    { name: "In Progress", value: inProgress, color: "#f59e0b" },
    { name: "Non-Compliant", value: nonCompliant, color: "#f43f5e" },
  ];
};

export default function GovernancePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.resourceType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <Tabs defaultValue="audit">
        <TabsList>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          <TabsTrigger value="validation">Knowledge Validation</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
        </TabsList>

        {/* Audit Logs */}
        <TabsContent value="audit">
          <motion.div variants={container} initial="hidden" animate="show" className="space-y-4 mt-4">
            <motion.div variants={item} className="flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search audit logs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 bg-card border-border/50" />
              </div>
              <Button variant="outline" size="sm"><Filter className="mr-1 h-4 w-4" />Filter</Button>
              <Button variant="outline" size="sm"><Download className="mr-1 h-4 w-4" />Export</Button>
            </motion.div>
            <motion.div variants={item}>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Timestamp</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Resource</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Severity</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLogs.map((log) => (
                        <TableRow key={log.id}>
                          <TableCell className="text-xs font-mono">{formatRelativeTime(log.createdAt)}</TableCell>
                          <TableCell className="text-sm">{log.userName}</TableCell>
                          <TableCell><Badge variant="secondary" className="text-[10px]">{log.action}</Badge></TableCell>
                          <TableCell className="text-xs text-muted-foreground">{log.resourceType}</TableCell>
                          <TableCell className="text-xs text-muted-foreground max-w-[200px] truncate">{log.details}</TableCell>
                          <TableCell>
                            <span className={`text-xs font-medium ${severityColors[log.severity]}`}>
                              {log.severity === "critical" && <AlertTriangle className="inline mr-1 h-3 w-3" />}
                              {log.severity}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </TabsContent>

        {/* Knowledge Validation */}
        <TabsContent value="validation">
          <motion.div variants={container} initial="hidden" animate="show" className="space-y-4 mt-4">
            {knowledgeValidations.map((validation) => (
              <motion.div key={validation.id} variants={item}>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-sm font-semibold">{validation.articleTitle}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">Reviewer: {validation.reviewerName} · {formatRelativeTime(validation.createdAt)}</p>
                      </div>
                      <Badge variant={validation.status === "pending" ? "warning" : validation.status === "approved" ? "success" : "destructive"}>
                        {validation.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs text-muted-foreground">Confidence:</span>
                      <Progress value={validation.confidenceLevel * 100} className="flex-1 max-w-[200px]" />
                      <span className="text-xs font-medium">{Math.round(validation.confidenceLevel * 100)}%</span>
                    </div>
                    {validation.comments && (
                      <p className="text-xs text-muted-foreground bg-muted/50 rounded p-2 mb-3">{validation.comments}</p>
                    )}
                    {validation.status === "pending" && (
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1"><ThumbsUp className="mr-1 h-3 w-3" />Approve</Button>
                        <Button size="sm" variant="outline" className="flex-1"><ThumbsDown className="mr-1 h-3 w-3" />Reject</Button>
                        <Button size="sm" variant="ghost"><Eye className="h-3 w-3" /></Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Compliance */}
        <TabsContent value="compliance">
          <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-3 mt-4">
            {(["GDPR", "SOC2", "ISO27001"] as const).map((framework) => {
              const data = frameworkData(framework);
              const total = data.reduce((a, b) => a + b.value, 0);
              const compliant = data.find((d) => d.name === "Compliant")?.value || 0;
              const pct = total > 0 ? Math.round((compliant / total) * 100) : 0;
              return (
                <motion.div key={framework} variants={item}>
                  <Card className="text-center">
                    <CardHeader>
                      <CardTitle className="text-base">{framework}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={150}>
                        <PieChart>
                          <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value" paddingAngle={3}>
                            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--foreground))" }} />
                        </PieChart>
                      </ResponsiveContainer>
                      <p className="text-2xl font-bold mt-2">{pct}%</p>
                      <p className="text-xs text-muted-foreground">Compliance Score</p>
                      <div className="flex justify-center gap-3 mt-3 text-[10px]">
                        {data.map((d) => (
                          <span key={d.name} className="flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />{d.name}: {d.value}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </TabsContent>

        {/* Users & Roles */}
        <TabsContent value="users">
          <motion.div variants={item} className="mt-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: "Alex Johnson", role: "Admin", dept: "Engineering", lastActive: "2m ago", status: "active" },
                      { name: "Sarah Palmer", role: "Editor", dept: "Knowledge Mgmt", lastActive: "15m ago", status: "active" },
                      { name: "Tom Bradley", role: "Reviewer", dept: "QA", lastActive: "1h ago", status: "active" },
                      { name: "Mike Ross", role: "Viewer", dept: "Operations", lastActive: "3h ago", status: "active" },
                      { name: "Emily Chen", role: "Editor", dept: "Training", lastActive: "1d ago", status: "inactive" },
                    ].map((user, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell><Badge variant="secondary">{user.role}</Badge></TableCell>
                        <TableCell className="text-sm text-muted-foreground">{user.dept}</TableCell>
                        <TableCell className="text-xs text-muted-foreground">{user.lastActive}</TableCell>
                        <TableCell><Badge variant={user.status === "active" ? "success" : "secondary"}>{user.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
