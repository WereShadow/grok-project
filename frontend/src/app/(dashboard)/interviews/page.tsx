"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { interviewSessions } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  MessageSquare, Plus, Play, CheckCircle2, Clock,
  Calendar, Target, HelpCircle, Mic, Type, ArrowRight,
} from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  scheduled: { color: "info", icon: Calendar },
  in_progress: { color: "warning", icon: Play },
  completed: { color: "success", icon: CheckCircle2 },
  cancelled: { color: "destructive", icon: Clock },
};

const mockQuestions = [
  { text: "Can you describe the business rules that govern the month-end GL reconciliation process?", category: "Business Rules", context: "Related to COBOL batch processing" },
  { text: "What happens when the POSTING-SUMMARY job fails mid-execution? What's the recovery procedure?", category: "Error Handling", context: "Critical path dependency identified" },
  { text: "Are there any undocumented dependencies between the batch scheduling jobs?", category: "Dependencies", context: "Knowledge gap detected in TWS configuration" },
];

export default function InterviewsPage() {
  const [selectedInterview, setSelectedInterview] = useState(interviewSessions[0]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Interview Agent</h1>
          <p className="text-sm text-muted-foreground mt-1">AI-powered knowledge extraction through guided interviews</p>
        </div>
        <Button>
          <Plus className="mr-1 h-4 w-4" /> New Interview
        </Button>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Interview List */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {interviewSessions.map((session) => {
                  const config = statusConfig[session.status];
                  const StatusIcon = config.icon;
                  return (
                    <div
                      key={session.id}
                      onClick={() => setSelectedInterview(session)}
                      className={`cursor-pointer rounded-lg p-3 transition-all duration-200 ${
                        selectedInterview.id === session.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar fallback={session.expertName} size="sm" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{session.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{session.expertName}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Badge variant={config.color as any} className="text-[10px]">
                              <StatusIcon className="mr-0.5 h-3 w-3" />{session.status.replace("_", " ")}
                            </Badge>
                            {session.completenessScore > 0 && (
                              <span className="text-[10px] text-muted-foreground">{session.completenessScore}% complete</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Interview */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          {/* Interview Header */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold">{selectedInterview.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">Expert: {selectedInterview.expertName}</p>
                </div>
                <Badge variant={statusConfig[selectedInterview.status]?.color as any}>
                  {selectedInterview.status.replace("_", " ")}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="rounded-lg bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold">{selectedInterview.totalQuestions}</p>
                  <p className="text-[10px] text-muted-foreground">Questions Asked</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold">{selectedInterview.totalResponses}</p>
                  <p className="text-[10px] text-muted-foreground">Responses</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold">{selectedInterview.completenessScore}%</p>
                  <p className="text-[10px] text-muted-foreground">Completeness</p>
                </div>
              </div>

              {/* Completeness gauge */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium">Knowledge Completeness</span>
                  <span className="text-xs text-muted-foreground">{selectedInterview.completenessScore}%</span>
                </div>
                <Progress
                  value={selectedInterview.completenessScore}
                  variant={selectedInterview.completenessScore >= 80 ? "success" : selectedInterview.completenessScore >= 50 ? "warning" : "danger"}
                />
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {selectedInterview.topicAreas.map((topic) => (
                  <Badge key={topic} variant="secondary">{topic}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <HelpCircle className="h-4 w-4" /> AI-Generated Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockQuestions.map((q, i) => (
                  <div key={i} className="rounded-lg border border-border/50 p-4 hover:bg-muted/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{q.text}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-[10px]">{q.category}</Badge>
                          <span className="text-[10px] text-muted-foreground">{q.context}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-4">
                <Button className="flex-1">
                  <Type className="mr-1 h-4 w-4" /> Respond via Text
                </Button>
                <Button variant="outline" className="flex-1">
                  <Mic className="mr-1 h-4 w-4" /> Respond via Voice
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
