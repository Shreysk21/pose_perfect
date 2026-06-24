import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Flame,
  Dumbbell,
  Target,
  Repeat,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { DAILY_RECORDS, POSES } from "@/lib/mockData";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · PoseFit AI" }] }),
  component: Dashboard,
});

function Dashboard() {
  const sessions = useAppStore((s) => s.sessions);
  const totalReps = sessions.reduce((a, s) => a + s.totalReps, 0);
  const weekRecs = DAILY_RECORDS.slice(-7).filter((d) => d.totalSessions > 0);
  const avgWeek = weekRecs.length
    ? Math.round(weekRecs.reduce((a, d) => a + d.avgAccuracy, 0) / weekRecs.length)
    : 0;
  const streak = computeStreak(DAILY_RECORDS);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">Your progress</h1>
        <p className="text-muted-foreground mt-1">
          Track form, streaks, and accuracy over time.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Flame} label="Current Streak" value={`${streak} days`} accent="text-warning" />
        <StatCard icon={Dumbbell} label="Total Workouts" value={String(sessions.length)} />
        <StatCard icon={Target} label="Avg Accuracy (week)" value={`${avgWeek}%`} accent="text-primary" />
        <StatCard icon={Repeat} label="Total Reps" value={totalReps.toLocaleString()} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Accuracy trend · last 30 days</h3>
          <div className="h-64 mt-3">
            <ResponsiveContainer>
              <LineChart data={DAILY_RECORDS.map((d) => ({ date: d.date.slice(5), acc: Math.round(d.avgAccuracy) }))}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="acc"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-semibold">Workout frequency · last 4 weeks</h3>
          <div className="h-64 mt-3">
            <ResponsiveContainer>
              <BarChart data={DAILY_RECORDS.slice(-28).map((d) => ({ date: d.date.slice(5), n: d.totalSessions }))}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="n" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Streak heatmap */}
      <div className="glass rounded-2xl p-5">
        <h3 className="font-semibold">Activity streak</h3>
        <p className="text-sm text-muted-foreground">Last 30 days</p>
        <div className="mt-4 grid grid-cols-15 gap-1.5" style={{ gridTemplateColumns: "repeat(15, minmax(0,1fr))" }}>
          {DAILY_RECORDS.map((d) => (
            <div
              key={d.date}
              title={`${d.date} · ${d.totalSessions} sessions`}
              className={cn(
                "aspect-square rounded-md",
                d.totalSessions === 0 && "bg-secondary/40",
                d.totalSessions === 1 && "bg-primary/25",
                d.totalSessions === 2 && "bg-primary/55",
                d.totalSessions >= 3 && "bg-primary",
              )}
            />
          ))}
        </div>
      </div>

      <Tabs defaultValue="recent">
        <TabsList>
          <TabsTrigger value="recent">Recent sessions</TabsTrigger>
          <TabsTrigger value="by-exercise">Progress by exercise</TabsTrigger>
        </TabsList>

        <TabsContent value="recent">
          <div className="glass rounded-2xl divide-y divide-border overflow-hidden">
            {sessions.map((s) => (
              <SessionRow key={s.sessionId} s={s} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="by-exercise">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {POSES.slice(0, 6).map((p) => {
              const data = Array.from({ length: 10 }, (_, i) => ({
                i,
                acc: 65 + Math.random() * 30,
              }));
              return (
                <div key={p.poseId} className="glass rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{p.poseName}</h4>
                    <span className="text-xs text-primary">
                      {Math.round(data[data.length - 1].acc)}%
                    </span>
                  </div>
                  <div className="h-20 mt-2">
                    <ResponsiveContainer>
                      <LineChart data={data}>
                        <Line
                          type="monotone"
                          dataKey="acc"
                          stroke="var(--primary)"
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{label}</p>
        <Icon className={cn("size-4", accent ?? "text-primary")} />
      </div>
      <p className="mt-2 text-2xl md:text-3xl font-display font-bold">{value}</p>
    </div>
  );
}

function SessionRow({ s }: { s: import("@/types").SessionSummary }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full grid grid-cols-2 md:grid-cols-5 gap-2 items-center px-4 py-3 hover:bg-secondary/40 text-left"
      >
        <div>
          <div className="font-medium">{s.poseName}</div>
          <div className="text-xs text-muted-foreground">
            {new Date(s.startedAt).toLocaleDateString()}
          </div>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Reps</span> · {s.totalReps}
        </div>
        <div className="text-sm hidden md:block">
          <span className="text-muted-foreground">Acc</span> · {Math.round(s.avgAccuracy)}%
        </div>
        <div className="text-sm hidden md:block">
          <span className="text-muted-foreground">Time</span> · {Math.round(s.durationSec / 60)}m
        </div>
        <div className="flex justify-end">
          <ChevronDown
            className={cn("size-4 transition-transform", open && "rotate-180")}
          />
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-muted-foreground">
          <p className="mb-2">Errors detected:</p>
          <div className="flex flex-wrap gap-2">
            {s.errorTags.map((e) => (
              <span key={e} className="text-xs px-2 py-1 rounded-md bg-destructive/15 text-destructive">
                {e}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function computeStreak(days: import("@/types").DailyRecord[]) {
  let n = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].totalSessions > 0) n++;
    else break;
  }
  return n;
}
