"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/primitives";
import { recentSessions } from "@/lib/mock-data";
import { formatDuration, formatDate } from "@/lib/utils";
import {
  Play, Pause, SkipBack, SkipForward, Volume2, Maximize2,
  Clock, Video, Search, MessageSquare, Code2,
} from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const mockTranscript = [
  { speaker: "Jane Morrison", text: "So when we hit the month-end processing, the first thing you want to check is the JCL parameter PARM='MONTHEND'.", time: "00:02:15", active: true },
  { speaker: "Interviewer", text: "What happens if that parameter is missing?", time: "00:02:45", active: false },
  { speaker: "Jane Morrison", text: "That's a common mistake new engineers make. Without it, the batch job runs in daily mode and skips the GL reconciliation step entirely. We found this out the hard way back in 2018.", time: "00:03:00", active: false },
  { speaker: "Jane Morrison", text: "The key thing to remember is that the POSTING-SUMMARY program has to complete before ACCOUNT-BALANCE starts. There's no TWS dependency set up for this — it's just tribal knowledge.", time: "00:04:15", active: false },
  { speaker: "Interviewer", text: "Why wasn't a dependency added to TWS?", time: "00:05:00", active: false },
  { speaker: "Jane Morrison", text: "Good question. The TWS admin at the time didn't understand the business requirement, and by the time we noticed, the workaround of manual scheduling was already embedded in the ops runbook.", time: "00:05:12", active: false },
];

export default function SessionsPage() {
  const [selectedSession, setSelectedSession] = useState(recentSessions[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSessions = recentSessions.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.expertName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Session List */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Capture Sessions</CardTitle>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search sessions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 bg-muted/50 border-0"
                />
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] pr-2">
                <div className="space-y-2">
                  {filteredSessions.map((session) => (
                    <div
                      key={session.id}
                      onClick={() => setSelectedSession(session)}
                      className={`cursor-pointer rounded-lg p-3 transition-all duration-200 ${
                        selectedSession.id === session.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar fallback={session.expertName} size="sm" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{session.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{session.expertName}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Badge variant="secondary" className="text-[10px]">{session.sessionType}</Badge>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                              <Clock className="h-3 w-3" />{formatDuration(session.durationSeconds)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Viewer */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          {/* Video Player */}
          <Card className="overflow-hidden">
            <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
              <div className="text-center">
                <Video className="mx-auto h-16 w-16 text-muted-foreground/30 mb-3" />
                <p className="text-sm text-muted-foreground">Session Recording</p>
                <p className="text-xs text-muted-foreground/60 mt-1">{selectedSession.title}</p>
              </div>
              {/* Player controls overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="mb-2 h-1 w-full rounded-full bg-white/20">
                  <div className="h-full w-1/3 rounded-full bg-primary" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:text-white hover:bg-white/10">
                      <SkipBack className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost" size="icon"
                      className="h-10 w-10 text-white hover:text-white hover:bg-white/10 rounded-full"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:text-white hover:bg-white/10">
                      <SkipForward className="h-4 w-4" />
                    </Button>
                    <span className="text-xs text-white/70">00:02:15 / {formatDuration(selectedSession.durationSeconds)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-white/70" />
                    <Maximize2 className="h-4 w-4 text-white/70 cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Session Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{selectedSession.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{selectedSession.description}</p>
                </div>
                <Badge variant={selectedSession.status === "completed" ? "success" : "warning"}>{selectedSession.status}</Badge>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedSession.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transcript & Code */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Transcript
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-2">
                  <div className="space-y-3">
                    {mockTranscript.map((seg, i) => (
                      <div key={i} className={`rounded-lg p-3 text-sm ${seg.active ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/30"}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-xs">{seg.speaker}</span>
                          <span className="text-[10px] text-muted-foreground font-mono">{seg.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{seg.text}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Code2 className="h-4 w-4" /> Code Context
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg bg-slate-950 p-4 font-mono text-xs h-[300px] overflow-auto">
                  <div className="text-slate-500 mb-2">{'// POSTING-SUMMARY.cbl — Line 245'}</div>
                  <pre className="text-green-400">{`       PERFORM MONTH-END-PROCESS
         THRU MONTH-END-PROCESS-EXIT.
         
       MONTH-END-PROCESS.
           IF WS-PARM-TYPE = 'MONTHEND'
              PERFORM GL-RECONCILIATION
              PERFORM BALANCE-FORWARD
              PERFORM GENERATE-REPORTS
           ELSE
              PERFORM DAILY-POSTING-ONLY
           END-IF.
           
       MONTH-END-PROCESS-EXIT.
           EXIT.
           
       GL-RECONCILIATION.
      * Critical: Must complete before
      * ACCOUNT-BALANCE job starts
           EXEC SQL
              SELECT SUM(AMOUNT)
              INTO :WS-TOTAL-POSTED
              FROM GL_MASTER
              WHERE PERIOD = :WS-PERIOD
           END-EXEC.`}</pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
