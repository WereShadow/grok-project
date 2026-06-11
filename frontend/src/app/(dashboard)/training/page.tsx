"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { trainingScenarios, assessments, certifications } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  GraduationCap, Play, Clock, Trophy, Target, Award,
  CheckCircle2, XCircle, Star, Zap, BarChart3,
} from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const difficultyColor = { beginner: "success", intermediate: "warning", advanced: "destructive" } as const;

const skillsData = [
  { skill: "COBOL", value: 72, fullMark: 100 },
  { skill: "JCL", value: 85, fullMark: 100 },
  { skill: "DB2", value: 68, fullMark: 100 },
  { skill: "CICS", value: 55, fullMark: 100 },
  { skill: "IMS", value: 40, fullMark: 100 },
  { skill: "z/OS", value: 62, fullMark: 100 },
];

export default function TrainingPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <Tabs defaultValue="scenarios">
        <TabsList>
          <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
        </TabsList>

        {/* Scenarios */}
        <TabsContent value="scenarios">
          <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
            {trainingScenarios.map((scenario) => (
              <motion.div key={scenario.id} variants={item} whileHover={{ y: -2 }}>
                <Card className="h-full hover:glow-sm transition-all duration-300 group">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant={difficultyColor[scenario.difficulty]}>{scenario.difficulty}</Badge>
                      <Badge variant="secondary">{scenario.technology}</Badge>
                    </div>
                    <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors">{scenario.title}</h3>
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{scenario.description}</p>
                    <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{scenario.estimatedMinutes}m</span>
                      <span className="flex items-center gap-1"><Trophy className="h-3 w-3" />{scenario.maxScore}pts</span>
                      <span className="flex items-center gap-1"><Target className="h-3 w-3" />{scenario.completionCount} completed</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-muted-foreground">Avg Score</span>
                        <span className="text-xs font-medium">{scenario.avgScore}%</span>
                      </div>
                      <Progress value={scenario.avgScore} variant={scenario.avgScore >= 80 ? "success" : scenario.avgScore >= 60 ? "warning" : "danger"} />
                    </div>
                    <Button className="w-full" size="sm">
                      <Play className="mr-1 h-4 w-4" /> Start Scenario
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Progress */}
        <TabsContent value="progress">
          <div className="grid gap-6 lg:grid-cols-2 mt-4">
            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Skills Radar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={skillsData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
                      <Radar name="Skills" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Assessment History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {assessments.map((a) => (
                      <div key={a.id} className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted/30 transition-colors">
                        {a.passed ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{a.scenarioTitle}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(a.completedAt)}</p>
                        </div>
                        <Badge variant="secondary">{a.technology}</Badge>
                        <span className={`text-sm font-bold ${a.passed ? "text-emerald-500" : "text-rose-500"}`}>
                          {a.score}/{a.maxScore}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        {/* Certifications */}
        <TabsContent value="certifications">
          <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
            {certifications.map((cert) => (
              <motion.div key={cert.id} variants={item}>
                <Card className="relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5" />
                  <CardContent className="relative p-6 text-center">
                    <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/20">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold mb-1">{cert.name}</h3>
                    <Badge variant="secondary" className="mb-3">{cert.technology}</Badge>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>Issued: {formatDate(cert.issuedAt)}</p>
                      <p>Expires: {formatDate(cert.expiresAt)}</p>
                    </div>
                    <Badge variant={cert.status === "active" ? "success" : "destructive"} className="mt-3">
                      {cert.status}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
