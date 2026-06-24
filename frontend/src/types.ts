export interface PoseReference {
  poseId: string;
  poseName: string;
  category: "yoga" | "strength" | "cardio";
  idealAngles: Record<string, number>;
  difficultyLevel: "Beginner" | "Intermediate" | "Advanced";
  description?: string;
}

export interface SessionSummary {
  sessionId: string;
  poseName: string;
  startedAt: string;
  endedAt: string;
  totalReps: number;
  avgAccuracy: number;
  caloriesEst: number;
  errorTags: string[];
  durationSec: number;
}

export interface RepLog {
  repNumber: number;
  accuracyScore: number;
  errorTags: string[];
  timestamp: string;
}

export interface DailyRecord {
  date: string;
  totalSessions: number;
  totalReps: number;
  avgAccuracy: number;
  streakCount: number;
}

export interface CoachFeedback {
  poseLabel: string;
  errorTags: string[];
  message: string;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  email: string;
  heightCm?: number;
  weightKg?: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatarUrl?: string;
  weeklyScore: number;
  monthlyScore: number;
  allTimeScore: number;
  isCurrentUser?: boolean;
}
