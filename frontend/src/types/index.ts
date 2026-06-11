export interface User {
  id: string;
  email: string;
  fullName: string;
  role: "admin" | "editor" | "viewer" | "expert";
  department: string;
  avatarUrl?: string;
  isActive: boolean;
  lastLogin: string;
  createdAt: string;
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  department: string;
  specialties: string[];
  yearsExperience: number;
  knowledgeCoverage: number;
  sessionsCount: number;
  articlesCount: number;
  retirementDate?: string;
  avatarUrl?: string;
  status: "active" | "retiring" | "retired";
}

export interface CaptureSession {
  id: string;
  expertId: string;
  expertName: string;
  title: string;
  description: string;
  sessionType: "screen" | "audio" | "video" | "meeting" | "terminal";
  status: "recording" | "processing" | "completed" | "failed";
  durationSeconds: number;
  technologies: string[];
  recordingUrl?: string;
  createdAt: string;
  completedAt?: string;
}

export interface Transcript {
  id: string;
  sessionId: string;
  segments: TranscriptSegment[];
  language: string;
  wordCount: number;
}

export interface TranscriptSegment {
  speaker: string;
  text: string;
  startTime: number;
  endTime: number;
  confidence: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  summary: string;
  technology: string;
  expertId: string;
  expertName: string;
  confidenceScore: number;
  status: "draft" | "reviewed" | "approved";
  tags: string[];
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessRule {
  id: string;
  name: string;
  description: string;
  system: string;
  module: string;
  logic: string;
  expertName: string;
  confidenceScore: number;
  createdAt: string;
}

export interface InterviewSession {
  id: string;
  expertId: string;
  expertName: string;
  title: string;
  topicAreas: string[];
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  completenessScore: number;
  totalQuestions: number;
  totalResponses: number;
  scheduledAt: string;
  completedAt?: string;
}

export interface InterviewQuestion {
  id: string;
  questionText: string;
  context: string;
  category: string;
  isFollowUp: boolean;
}

export interface CodeRepository {
  id: string;
  name: string;
  description: string;
  language: string;
  totalFiles: number;
  totalLines: number;
  lastAnalyzedAt: string;
}

export interface CodeAnalysis {
  id: string;
  repositoryId: string;
  repositoryName: string;
  analysisType: "dependency" | "dataflow" | "business_rule" | "impact" | "dead_code";
  status: "pending" | "running" | "completed" | "failed";
  findingsCount: number;
  createdAt: string;
  completedAt?: string;
}

export interface ExpertClone {
  id: string;
  expertId: string;
  name: string;
  avatarUrl?: string;
  specialties: string[];
  knowledgeCoverage: number;
  totalConversations: number;
  totalMessages: number;
  isActive: boolean;
}

export interface CloneMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  confidenceScore?: number;
  createdAt: string;
}

export interface Citation {
  id: string;
  source: string;
  title: string;
  excerpt: string;
  confidenceScore: number;
}

export interface TrainingScenario {
  id: string;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  technology: string;
  estimatedMinutes: number;
  maxScore: number;
  completionCount: number;
  avgScore: number;
}

export interface TrainingSessionData {
  id: string;
  scenarioId: string;
  status: "in_progress" | "completed" | "abandoned";
  score: number;
  timeSpentSeconds: number;
  hintsUsed: number;
}

export interface Assessment {
  id: string;
  scenarioTitle: string;
  technology: string;
  score: number;
  maxScore: number;
  passed: boolean;
  completedAt: string;
}

export interface Certification {
  id: string;
  name: string;
  technology: string;
  issuedAt: string;
  expiresAt: string;
  status: "active" | "expired" | "revoked";
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  severity: "info" | "warning" | "critical";
  createdAt: string;
}

export interface ComplianceRecord {
  id: string;
  framework: "GDPR" | "SOC2" | "ISO27001";
  controlId: string;
  controlName: string;
  status: "compliant" | "non_compliant" | "in_progress";
  lastAssessedAt: string;
  nextAssessmentAt: string;
}

export interface KnowledgeValidation {
  id: string;
  articleTitle: string;
  articleId: string;
  reviewerName: string;
  status: "pending" | "approved" | "rejected" | "needs_revision";
  confidenceLevel: number;
  comments: string;
  createdAt: string;
}

export interface DashboardMetrics {
  captureRate: number;
  captureRateTrend: number;
  expertCoverage: number;
  expertCoverageTrend: number;
  retirementRisk: number;
  retirementRiskCount: number;
  knowledgeHealthScore: number;
  knowledgeHealthTrend: number;
  totalSessions: number;
  totalArticles: number;
  totalExperts: number;
  activeInterviews: number;
}

export interface GraphNode {
  id: string;
  label: string;
  type: "system" | "expert" | "knowledge" | "issue" | "rule" | "module";
  group: string;
  val: number;
  color?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
  type: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphEdge[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: "capture" | "interview" | "knowledge" | "training" | "system";
}

export interface ChartDataPoint {
  name: string;
  value: number;
  previous?: number;
}
