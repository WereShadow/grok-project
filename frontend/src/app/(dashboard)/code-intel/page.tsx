"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/primitives";
import { codeRepositories, codeAnalyses, businessRules } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  Code2, GitBranch, FileCode, Play, AlertTriangle,
  CheckCircle2, Loader2, BookOpen, ArrowRight, Database,
} from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const langIcons: Record<string, string> = { COBOL: "🔵", JCL: "🟠", RPG: "🟢", "PL/I": "🟣", Fortran: "🔴", "SAP ABAP": "🟡" };

const analysisStatusConfig = {
  completed: { color: "success", icon: CheckCircle2 },
  running: { color: "warning", icon: Loader2 },
  pending: { color: "secondary", icon: Code2 },
  failed: { color: "destructive", icon: AlertTriangle },
};

export default function CodeIntelPage() {
  const [selectedRepo, setSelectedRepo] = useState(codeRepositories[0]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Repositories */}
      <motion.div variants={item}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Repositories</h2>
          <Button size="sm"><Play className="mr-1 h-4 w-4" /> New Analysis</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {codeRepositories.map((repo) => (
            <Card
              key={repo.id}
              className={`cursor-pointer transition-all duration-200 ${selectedRepo.id === repo.id ? "ring-2 ring-primary glow-sm" : "hover:bg-muted/30"}`}
              onClick={() => setSelectedRepo(repo)}
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{langIcons[repo.language] || "📄"}</span>
                  <div>
                    <h3 className="text-sm font-semibold">{repo.name}</h3>
                    <p className="text-xs text-muted-foreground">{repo.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded bg-muted/50 p-1.5">
                    <p className="text-sm font-bold">{repo.totalFiles}</p>
                    <p className="text-[10px] text-muted-foreground">Files</p>
                  </div>
                  <div className="rounded bg-muted/50 p-1.5">
                    <p className="text-sm font-bold">{(repo.totalLines / 1000).toFixed(0)}K</p>
                    <p className="text-[10px] text-muted-foreground">Lines</p>
                  </div>
                  <div className="rounded bg-muted/50 p-1.5">
                    <Badge variant="secondary" className="text-[10px]">{repo.language}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Code Viewer */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FileCode className="h-4 w-4" /> Code Viewer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-slate-950 p-1 overflow-hidden">
                <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-500" />
                    <span className="h-3 w-3 rounded-full bg-amber-500" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-xs text-slate-400 font-mono">ACCT-POSTING.cbl</span>
                </div>
                <pre className="p-4 text-xs font-mono leading-6 overflow-auto h-[350px] scrollbar-thin text-slate-300">
{`       IDENTIFICATION DIVISION.
       PROGRAM-ID. ACCT-POSTING.
       AUTHOR. LEGACY-BANKING-TEAM.
      *=======================================
      * Account Posting Module
      * Handles GL entries and reconciliation
      * Last modified: Jane Morrison, 2024
      *=======================================
       
       ENVIRONMENT DIVISION.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-PARM-TYPE          PIC X(10).
       01  WS-PERIOD             PIC X(06).
       01  WS-TOTAL-POSTED       PIC S9(15)V99 COMP-3.
       01  WS-RECON-STATUS       PIC X(01).
           88 RECON-OK            VALUE 'Y'.
           88 RECON-FAIL          VALUE 'N'.
       
       PROCEDURE DIVISION.
       MAIN-PROCESS.
`}<span className="text-amber-400">{`      * CRITICAL: Check parm before processing
      * Missing MONTHEND parm causes daily-only mode`}</span>{`
           ACCEPT WS-PARM-TYPE FROM JCL-PARM.
           
           EVALUATE WS-PARM-TYPE
             WHEN 'MONTHEND'
               PERFORM MONTH-END-PROCESS
             WHEN 'DAILY'
               PERFORM DAILY-POSTING-ONLY
             WHEN OTHER
               DISPLAY 'INVALID PARM: ' WS-PARM-TYPE
               MOVE 16 TO RETURN-CODE
               STOP RUN
           END-EVALUATE.
           
           STOP RUN.`}</pre>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Analysis Results */}
        <motion.div variants={item} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <GitBranch className="h-4 w-4" /> Analysis Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {codeAnalyses.map((analysis) => {
                  const config = analysisStatusConfig[analysis.status];
                  const StatusIcon = config.icon;
                  return (
                    <div key={analysis.id} className="flex items-center gap-3 rounded-lg p-3 hover:bg-muted/30 transition-colors">
                      <StatusIcon className={`h-5 w-5 shrink-0 ${analysis.status === "running" ? "animate-spin text-amber-500" : analysis.status === "completed" ? "text-emerald-500" : "text-muted-foreground"}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium capitalize">{analysis.analysisType.replace("_", " ")} Analysis</p>
                        <p className="text-xs text-muted-foreground">{analysis.repositoryName} · {formatDate(analysis.createdAt)}</p>
                      </div>
                      {analysis.findingsCount > 0 && (
                        <Badge variant="secondary">{analysis.findingsCount} findings</Badge>
                      )}
                      <Badge variant={config.color as any}>{analysis.status}</Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Business Rules */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Extracted Business Rules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {businessRules.map((rule) => (
                  <div key={rule.id} className="rounded-lg border border-border/50 p-3 hover:bg-muted/20 transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm font-medium">{rule.name}</h4>
                      <Badge variant="info">{Math.round(rule.confidenceScore * 100)}%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{rule.description}</p>
                    <div className="rounded bg-slate-950 p-2 font-mono text-[11px] text-emerald-400 mb-2">{rule.logic}</div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Database className="h-3 w-3" />
                      <span>{rule.system} / {rule.module}</span>
                      <span>·</span>
                      <span>By {rule.expertName}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
