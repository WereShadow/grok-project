"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/primitives";
import { Textarea } from "@/components/ui/primitives";
import { expertClones, sampleCloneMessages } from "@/lib/mock-data";
import {
  Send, Bot, BookOpen, Quote, ExternalLink, Sparkles,
  MessageSquare, Search, Star,
} from "lucide-react";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const suggestedQuestions = [
  "How do you troubleshoot month-end batch failures?",
  "What are the common DB2 deadlock scenarios?",
  "Explain the GL posting reconciliation process.",
  "What mistakes do new engineers commonly make?",
];

export default function ExpertClonePage() {
  const [selectedClone, setSelectedClone] = useState(expertClones[0]);
  const [messages, setMessages] = useState(sampleCloneMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = {
      id: `msg-${Date.now()}`, role: "user" as const, content: input, createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const cloneMsg = {
        id: `msg-${Date.now() + 1}`, role: "assistant" as const,
        content: `Based on my experience with ${selectedClone.specialties[0]}, I can help with that. The key thing to understand is that these legacy systems have evolved over decades, and many of the design decisions were made under constraints that no longer exist. However, the business logic embedded in them is still critical.\n\nLet me walk you through the approach I would take...`,
        citations: [
          { id: "c-auto", source: "Captured Session", title: "Related Knowledge", excerpt: "Relevant excerpt from expert's captured sessions...", confidenceScore: 0.87 },
        ],
        confidenceScore: 0.89, createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, cloneMsg]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="h-[calc(100vh-8rem)]">
      <div className="grid h-full gap-6 lg:grid-cols-4">
        {/* Expert Selection */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Bot className="h-4 w-4" /> Expert Clones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {expertClones.map((clone) => (
                  <div
                    key={clone.id}
                    onClick={() => setSelectedClone(clone)}
                    className={`cursor-pointer rounded-lg p-3 transition-all duration-200 ${
                      selectedClone.id === clone.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar fallback={clone.name} size="sm" />
                        <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{clone.name}</p>
                        <p className="text-[10px] text-muted-foreground">{clone.knowledgeCoverage}% coverage</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {clone.specialties.slice(0, 3).map((s) => (
                        <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Interface */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="flex h-full flex-col">
            {/* Chat header */}
            <div className="flex items-center gap-3 border-b border-border/50 p-4">
              <Avatar fallback={selectedClone.name} size="sm" />
              <div>
                <p className="text-sm font-semibold">{selectedClone.name}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-indigo-400" /> AI Expert Clone · {selectedClone.totalMessages} messages served
                </p>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-xl p-4 ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 border border-border/50"
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      {msg.citations && msg.citations.length > 0 && (
                        <div className="mt-3 space-y-2 border-t border-border/30 pt-3">
                          <p className="text-[10px] font-medium text-muted-foreground flex items-center gap-1">
                            <BookOpen className="h-3 w-3" /> Sources
                          </p>
                          {msg.citations.map((c) => (
                            <div key={c.id} className="rounded-md bg-background/50 p-2 text-xs">
                              <p className="font-medium flex items-center gap-1">
                                <Quote className="h-3 w-3 text-indigo-400" /> {c.title}
                              </p>
                              <p className="text-muted-foreground mt-0.5">{c.excerpt}</p>
                              <div className="mt-1 flex items-center gap-2">
                                <Badge variant="info" className="text-[10px]">{Math.round(c.confidenceScore * 100)}%</Badge>
                                <span className="text-[10px] text-muted-foreground">{c.source}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      {msg.confidenceScore && (
                        <div className="mt-2 flex items-center gap-1">
                          <Star className="h-3 w-3 text-amber-400" />
                          <span className="text-[10px] text-muted-foreground">
                            Confidence: {Math.round(msg.confidenceScore * 100)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-xs">{selectedClone.name} is thinking...</span>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Suggested questions */}
            <div className="border-t border-border/50 px-4 py-2">
              <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(q)}
                    className="shrink-0 rounded-full border border-border/50 px-3 py-1 text-xs text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="border-t border-border/50 p-4">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  placeholder={`Ask ${selectedClone.name.split(" ")[0]}...`}
                  className="flex-1 bg-muted/50 border-0"
                />
                <Button onClick={handleSend} disabled={!input.trim()} size="icon" className="shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Context Panel */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Context</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">SPECIALTIES</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedClone.specialties.map((s) => (
                      <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">KNOWLEDGE COVERAGE</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-muted">
                      <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600" style={{ width: `${selectedClone.knowledgeCoverage}%` }} />
                    </div>
                    <span className="text-sm font-semibold">{selectedClone.knowledgeCoverage}%</span>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">STATS</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-muted/50 p-2 text-center">
                      <p className="text-lg font-bold">{selectedClone.totalConversations}</p>
                      <p className="text-[10px] text-muted-foreground">Conversations</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-2 text-center">
                      <p className="text-lg font-bold">{selectedClone.totalMessages}</p>
                      <p className="text-[10px] text-muted-foreground">Messages</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground mb-2">RELATED ARTICLES</h4>
                  <div className="space-y-2">
                    {["COBOL Batch Processing", "DB2 Performance Tuning", "CICS Recovery"].map((title) => (
                      <div key={title} className="flex items-center gap-2 rounded-lg p-2 hover:bg-muted/50 cursor-pointer transition-colors">
                        <BookOpen className="h-3 w-3 text-muted-foreground shrink-0" />
                        <span className="text-xs truncate">{title}</span>
                        <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0 ml-auto" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
