import type {
  PoseReference,
  SessionSummary,
  DailyRecord,
  LeaderboardEntry,
} from "@/types";

export const POSES: PoseReference[] = [
  {
    poseId: "squat",
    poseName: "Squat",
    category: "strength",
    idealAngles: { knee: 90, hip: 100 },
    difficultyLevel: "Beginner",
    description: "Lower body powerhouse — targets quads, glutes & hamstrings.",
  },
  {
    poseId: "pushup",
    poseName: "Push-up",
    category: "strength",
    idealAngles: { elbow: 90, shoulder: 60 },
    difficultyLevel: "Intermediate",
    description: "Classic upper-body builder for chest, shoulders, triceps.",
  },
  {
    poseId: "plank",
    poseName: "Plank",
    category: "strength",
    idealAngles: { hip: 175, shoulder: 90 },
    difficultyLevel: "Beginner",
    description: "Core stability hold — keep a perfectly straight line.",
  },
  {
    poseId: "bicep-curl",
    poseName: "Bicep Curl",
    category: "strength",
    idealAngles: { elbow: 45 },
    difficultyLevel: "Beginner",
    description: "Isolated arm strength — controlled tempo wins.",
  },
  {
    poseId: "warrior-2",
    poseName: "Warrior II",
    category: "yoga",
    idealAngles: { frontKnee: 90, backLeg: 175 },
    difficultyLevel: "Intermediate",
    description: "Grounded standing pose for strength & focus.",
  },
  {
    poseId: "downward-dog",
    poseName: "Downward Dog",
    category: "yoga",
    idealAngles: { hip: 80, shoulder: 170 },
    difficultyLevel: "Beginner",
    description: "Inverted V — stretches the entire posterior chain.",
  },
  {
    poseId: "tree",
    poseName: "Tree Pose",
    category: "yoga",
    idealAngles: { standingKnee: 175, foldedKnee: 30 },
    difficultyLevel: "Beginner",
    description: "Single-leg balance — find a steady gaze point.",
  },
  {
    poseId: "cobra",
    poseName: "Cobra",
    category: "yoga",
    idealAngles: { elbow: 140, backArch: 30 },
    difficultyLevel: "Intermediate",
    description: "Gentle backbend opening the chest and spine.",
  },
];

const today = new Date();
const isoDay = (d: Date) => d.toISOString().slice(0, 10);

export const DAILY_RECORDS: DailyRecord[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date(today);
  d.setDate(d.getDate() - (29 - i));
  const sessions = Math.random() > 0.25 ? Math.floor(Math.random() * 3) + 1 : 0;
  return {
    date: isoDay(d),
    totalSessions: sessions,
    totalReps: sessions * (10 + Math.floor(Math.random() * 25)),
    avgAccuracy: sessions ? 70 + Math.random() * 25 : 0,
    streakCount: sessions ? i : 0,
  };
});

export const SESSIONS: SessionSummary[] = Array.from({ length: 10 }, (_, i) => {
  const pose = POSES[i % POSES.length];
  const d = new Date(today);
  d.setDate(d.getDate() - i);
  const dur = 300 + Math.floor(Math.random() * 900);
  return {
    sessionId: `s-${i}`,
    poseName: pose.poseName,
    startedAt: new Date(d.getTime() - dur * 1000).toISOString(),
    endedAt: d.toISOString(),
    totalReps: 8 + Math.floor(Math.random() * 30),
    avgAccuracy: 70 + Math.random() * 25,
    caloriesEst: 40 + Math.floor(Math.random() * 180),
    durationSec: dur,
    errorTags: ["knee_cave", "back_rounded", "shallow_depth"].slice(0, (i % 3) + 1),
  };
});

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: "Ava Chen", weeklyScore: 2840, monthlyScore: 11200, allTimeScore: 48210 },
  { rank: 2, name: "Marcus Reid", weeklyScore: 2710, monthlyScore: 10850, allTimeScore: 44900 },
  { rank: 3, name: "Priya Shah", weeklyScore: 2590, monthlyScore: 9980, allTimeScore: 41020 },
  { rank: 4, name: "You", weeklyScore: 2430, monthlyScore: 9210, allTimeScore: 38740, isCurrentUser: true },
  { rank: 5, name: "Liam O'Brien", weeklyScore: 2380, monthlyScore: 9100, allTimeScore: 37210 },
  ...Array.from({ length: 15 }, (_, i) => ({
    rank: 6 + i,
    name: ["Jordan", "Sam", "Riley", "Taylor", "Casey", "Morgan", "Quinn", "Alex"][i % 8] + " " + ["K.", "M.", "L.", "P.", "R."][i % 5],
    weeklyScore: 2200 - i * 80,
    monthlyScore: 8800 - i * 300,
    allTimeScore: 35000 - i * 1100,
  })),
];

export const COACH_TIPS = [
  {
    pose: "Squat",
    mistake: "Knees caving inward",
    correction: "Drive knees outward, keep them tracking over your toes.",
    risk: "High" as const,
  },
  {
    pose: "Squat",
    mistake: "Heels lifting off the floor",
    correction: "Shift weight back; consider elevating heels slightly if mobility-limited.",
    risk: "Medium" as const,
  },
  {
    pose: "Push-up",
    mistake: "Hips sagging",
    correction: "Brace your core and squeeze glutes — body forms one straight line.",
    risk: "Medium" as const,
  },
  {
    pose: "Plank",
    mistake: "Hips too high",
    correction: "Lower your hips until shoulders, hips, and ankles align.",
    risk: "Low" as const,
  },
  {
    pose: "Bicep Curl",
    mistake: "Swinging the torso",
    correction: "Lock elbows at sides; move only the forearm.",
    risk: "Low" as const,
  },
  {
    pose: "Warrior II",
    mistake: "Front knee collapsing inward",
    correction: "Stack knee directly above the ankle, point it toward middle toes.",
    risk: "High" as const,
  },
  {
    pose: "Downward Dog",
    mistake: "Rounded upper back",
    correction: "Externally rotate shoulders, press the floor away with your palms.",
    risk: "Medium" as const,
  },
  {
    pose: "Tree Pose",
    mistake: "Foot pressed against the knee joint",
    correction: "Place foot above or below the knee, never directly on it.",
    risk: "High" as const,
  },
  {
    pose: "Cobra",
    mistake: "Crunching the lower back",
    correction: "Lengthen through the crown of the head; engage glutes lightly.",
    risk: "Medium" as const,
  },
];

export const SAMPLE_FEEDBACK: string[] = [
  "Keep your knees aligned over your toes.",
  "Chest up — proud posture through the rep.",
  "Slow down the eccentric — control the descent.",
  "Brace your core before initiating the movement.",
  "Drive through your heels at the bottom.",
  "Beautiful depth — hold that bottom position for half a second.",
];
