import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pause,
  Square,
  ChevronRight,
  ChevronLeft,
  Bot,
  Flame,
  Activity,
  Clock,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { PoseDetector } from "@/components/PoseDetector";
import { POSES, SAMPLE_FEEDBACK } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import type { CoachFeedback, SessionSummary } from "@/types";

export const Route = createFileRoute("/_app/session/$poseId")({
  head: () => ({ meta: [{ title: "Live Session · PoseFit AI" }] }),
  component: SessionScreen,
});

function SessionScreen() {
  const { poseId } = Route.useParams();
  const pose = useMemo(
    () => POSES.find((p) => p.poseId === poseId) ?? {
      poseId: "auto",
      poseName: "Auto-Detect",
      category: "strength" as const,
      idealAngles: {},
      difficultyLevel: "Beginner" as const,
    },
    [poseId],
  );

  const [running, setRunning] = useState(false);
  const [reps, setReps] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [angles, setAngles] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [feedback, setFeedback] = useState<CoachFeedback[]>([]);
  const [coachTyping, setCoachTyping] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const navigate = useNavigate();
  const addSession = useAppStore((s) => s.addSession);
  const startedAtRef = useRef<Date | null>(null);

  // Mock per-frame analysis driven by detector results (or interval fallback)
  const handleResults = useCallback(() => {
    if (!running) return;
    // TODO: replace with real backend scoring (FastAPI /analyze frame)
    const newConf = 80 + Math.random() * 18;
    setConfidence(newConf);
    setAngles({
      Knee: Math.round(80 + Math.random() * 30),
      Hip: Math.round(95 + Math.random() * 25),
      Shoulder: Math.round(70 + Math.random() * 30),
      Elbow: Math.round(60 + Math.random() * 50),
    });
    // Randomly flag a side (left=25,27 or right=26,28) to simulate form error
    if (Math.random() < 0.15) {
      setFlagged(new Set([25, 27]));
    } else {
      setFlagged(new Set());
    }
  }, [running]);

  // Timer + simulated reps
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    const r = setInterval(() => {
      // TODO: replace with real rep-detection events
      setReps((n) => n + 1);
      setAccuracy((a) => Math.round((a * 0.7 + (70 + Math.random() * 28) * 0.3)));
    }, 3500);
    return () => {
      clearInterval(t);
      clearInterval(r);
    };
  }, [running]);

  // Periodic AI coach feedback
  useEffect(() => {
    if (!running) return;
    const f = setInterval(() => {
      setCoachTyping(true);
      // TODO: replace with real coach RAG call (FastAPI /coach/feedback)
      setTimeout(() => {
        const msg = SAMPLE_FEEDBACK[Math.floor(Math.random() * SAMPLE_FEEDBACK.length)];
        setFeedback((arr) =>
          [
            ...arr,
            {
              poseLabel: pose.poseName,
              errorTags: ["form_drift"],
              message: msg,
              timestamp: new Date().toISOString(),
            },
          ].slice(-6),
        );
        setCoachTyping(false);
      }, 900);
    }, 7000);
    return () => clearInterval(f);
  }, [running, pose.poseName]);

  function start() {
    if (!startedAtRef.current) startedAtRef.current = new Date();
    setRunning(true);
  }

  function endSession() {
    setRunning(false);
    setSummaryOpen(true);
  }

  function saveAndGo() {
    const startedAt = startedAtRef.current ?? new Date();
    const endedAt = new Date();
    const summary: SessionSummary = {
      sessionId: `s-${Date.now()}`,
      poseName: pose.poseName,
      startedAt: startedAt.toISOString(),
      endedAt: endedAt.toISOString(),
      totalReps: reps,
      avgAccuracy: accuracy,
      caloriesEst: Math.round((elapsed / 60) * 6),
      durationSec: elapsed,
      errorTags: ["knee_alignment", "depth"],
    };
    addSession(summary);
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-primary">
            {pose.category}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold">{pose.poseName}</h1>
        </div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="hidden lg:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          {collapsed ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          {collapsed ? "Show panel" : "Hide panel"}
        </button>
      </div>

      <div className={cn("grid gap-4", collapsed ? "lg:grid-cols-1" : "lg:grid-cols-[1fr_360px]")}>
        {/* Webcam */}
        <div className="space-y-4">
          <div className="aspect-video relative">
            <PoseDetector running={running} flaggedJoints={flagged} onResults={handleResults} />
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className={cn(
                "px-2 py-1 rounded-md text-xs font-medium",
                running ? "bg-success/20 text-success" : "bg-muted text-muted-foreground",
              )}>
                {running ? "● Live" : "Paused"}
              </span>
              <span className="px-2 py-1 rounded-md text-xs bg-background/70">
                <Clock className="size-3 inline mr-1" />
                {fmtTime(elapsed)}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="glass rounded-2xl p-3 flex items-center justify-center gap-2">
            {!running ? (
              <Button onClick={start} className="glow-primary">
                <Play className="size-4 mr-1" /> Start
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setRunning(false)}>
                <Pause className="size-4 mr-1" /> Pause
              </Button>
            )}
            <Button variant="outline" onClick={() => { setReps(0); setAccuracy(0); setElapsed(0); }}>
              <Square className="size-4 mr-1" /> Reset
            </Button>
            <Button variant="destructive" onClick={endSession}>
              End Session
            </Button>
          </div>
        </div>

        {/* Side panel */}
        {!collapsed && (
          <aside className="space-y-4">
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Detected</p>
                  <p className="font-semibold">{pose.poseName}</p>
                </div>
                <span className="text-xs font-medium text-primary">
                  {Math.round(confidence)}% conf.
                </span>
              </div>
            </div>

            {/* Accuracy ring */}
            <div className="glass rounded-2xl p-4 flex items-center gap-4">
              <AccuracyRing value={accuracy} />
              <div>
                <p className="text-xs text-muted-foreground">Live accuracy</p>
                <motion.p
                  key={reps}
                  initial={{ scale: 0.9, opacity: 0.6 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-4xl font-display font-bold"
                >
                  {reps}
                </motion.p>
                <p className="text-xs text-muted-foreground">reps</p>
              </div>
            </div>

            {/* Angles */}
            <div className="glass rounded-2xl p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                <Activity className="size-3" /> Joint Angles
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(angles).length === 0 && (
                  <p className="text-xs text-muted-foreground col-span-2">
                    Start the session to read angles…
                  </p>
                )}
                {Object.entries(angles).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between bg-secondary/50 rounded-lg px-3 py-2">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-mono font-semibold">{v}°</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Coach feedback */}
            <div className="glass rounded-2xl p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                <Bot className="size-3" /> AI Coach
              </p>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {feedback.map((f, i) => (
                    <motion.div
                      key={f.timestamp + i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-2"
                    >
                      <div className="size-7 shrink-0 rounded-full bg-primary/20 text-primary grid place-items-center">
                        <Bot className="size-3.5" />
                      </div>
                      <div className="bg-secondary/60 rounded-2xl rounded-tl-sm px-3 py-2 text-sm">
                        {f.message}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {coachTyping && (
                  <div className="flex gap-2 items-center">
                    <div className="size-7 rounded-full bg-primary/20 text-primary grid place-items-center">
                      <Bot className="size-3.5" />
                    </div>
                    <div className="bg-secondary/60 rounded-2xl rounded-tl-sm px-3 py-2 flex gap-1">
                      <Dot delay={0} />
                      <Dot delay={0.15} />
                      <Dot delay={0.3} />
                    </div>
                  </div>
                )}
                {feedback.length === 0 && !coachTyping && (
                  <p className="text-xs text-muted-foreground">
                    Coach cues will appear here as you move.
                  </p>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Summary modal */}
      <Dialog open={summaryOpen} onOpenChange={setSummaryOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Session complete 🎉</DialogTitle>
            <DialogDescription>
              Here's how you did. Save it to your dashboard to keep your streak.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Total reps" value={String(reps)} />
            <Stat label="Avg accuracy" value={`${accuracy}%`} />
            <Stat label="Duration" value={fmtTime(elapsed)} />
            <Stat
              label="Calories"
              value={`${Math.round((elapsed / 60) * 6)} kcal`}
              icon={<Flame className="size-4 text-warning" />}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Errors detected
            </p>
            <div className="flex flex-wrap gap-2">
              {["knee_alignment", "depth_shallow"].map((e) => (
                <span
                  key={e}
                  className="text-xs px-2 py-1 rounded-md bg-destructive/15 text-destructive"
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSummaryOpen(false)}>
              Close
            </Button>
            <Button onClick={saveAndGo} className="glow-primary">
              <Save className="size-4 mr-1" /> Save & View Dashboard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-xs text-muted-foreground flex items-center gap-1">
        {icon} {label}
      </div>
      <div className="text-2xl font-display font-bold mt-1">{value}</div>
    </div>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.span
      className="block size-1.5 rounded-full bg-primary"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{ duration: 0.9, repeat: Infinity, delay }}
    />
  );
}

function AccuracyRing({ value }: { value: number }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative size-20">
      <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
        <circle cx="40" cy="40" r={r} stroke="var(--muted)" strokeWidth="6" fill="none" />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          stroke="var(--primary)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display font-bold">{Math.round(pct)}</span>
      </div>
    </div>
  );
}

function fmtTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
