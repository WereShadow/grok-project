"use client";

import React, { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { knowledgeArticles, graphData } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import {
  Search, Filter, LayoutGrid, List, GitBranch, Clock,
  Star, Eye, ChevronRight, Sparkles,
} from "lucide-react";

const ForceGraph = dynamic(() => import("react-force-graph-2d"), { ssr: false });

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const confidenceColor = (score: number) =>
  score >= 0.9 ? "success" : score >= 0.7 ? "warning" : "destructive";

export default function KnowledgePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"grid" | "list" | "graph">("grid");

  const filtered = useMemo(() =>
    knowledgeArticles.filter((a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.technology.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.expertName.toLowerCase().includes(searchQuery.toLowerCase())
    ), [searchQuery]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Search & Controls */}
      <motion.div variants={item} className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search knowledge articles, business rules, experts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 h-11 bg-card border-border/50"
          />
          <Badge variant="info" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">
            <Sparkles className="mr-1 h-3 w-3" /> Semantic
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Filter className="mr-1 h-4 w-4" />Filters</Button>
          <div className="flex rounded-lg border border-border/50 p-0.5">
            <Button variant={view === "grid" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setView("grid")}>
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button variant={view === "list" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setView("list")}>
              <List className="h-4 w-4" />
            </Button>
            <Button variant={view === "graph" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setView("graph")}>
              <GitBranch className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Results count */}
      <motion.div variants={item}>
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filtered.length}</span> knowledge articles
        </p>
      </motion.div>

      {/* Grid View */}
      {view === "grid" && (
        <motion.div variants={container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <motion.div key={article.id} variants={item} whileHover={{ y: -2 }}>
              <Card className="h-full cursor-pointer hover:glow-sm transition-all duration-300 group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary">{article.technology}</Badge>
                    <Badge variant={confidenceColor(article.confidenceScore)}>
                      {Math.round(article.confidenceScore * 100)}%
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{article.summary}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <Avatar fallback={article.expertName} size="sm" />
                    <div>
                      <p className="text-xs font-medium">{article.expertName}</p>
                      <p className="text-[10px] text-muted-foreground">{formatDate(article.updatedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{article.viewCount}</span>
                    <span className="flex items-center gap-1"><Star className="h-3 w-3" />{article.status}</span>
                    <div className="flex-1" />
                    <div className="flex gap-1">
                      {article.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded bg-muted px-1.5 py-0.5 text-[10px]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* List View */}
      {view === "list" && (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
          {filtered.map((article) => (
            <motion.div key={article.id} variants={item}>
              <Card className="cursor-pointer hover:bg-muted/30 transition-all duration-200">
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar fallback={article.expertName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{article.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{article.summary}</p>
                  </div>
                  <Badge variant="secondary">{article.technology}</Badge>
                  <Badge variant={confidenceColor(article.confidenceScore)}>
                    {Math.round(article.confidenceScore * 100)}%
                  </Badge>
                  <span className="text-xs text-muted-foreground hidden md:block">{formatDate(article.updatedAt)}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Graph View */}
      {view === "graph" && (
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Knowledge Graph</CardTitle>
              <div className="flex gap-4 text-xs">
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />Systems</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />Experts</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" />Knowledge</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" />Issues</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-purple-500" />Modules</span>
                <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-cyan-500" />Rules</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[500px] w-full rounded-lg border border-border/50 bg-background overflow-hidden">
                <ForceGraph
                  graphData={graphData}
                  nodeLabel="label"
                  nodeColor={(node: any) => node.color || "#6366f1"}
                  nodeVal={(node: any) => node.val || 5}
                  linkColor={() => "rgba(148, 163, 184, 0.2)"}
                  linkWidth={1.5}
                  backgroundColor="transparent"
                  width={800}
                  height={500}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
