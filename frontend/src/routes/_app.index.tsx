import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  LineChart,
  Repeat,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/")({
  head: () => ({
    meta: [
      { title: "PoseFit AI — Real-time Pose & Form Coach" },
      {
        name: "description",
        content:
          "Real-time AI pose correction, rep counting, accuracy scoring and a personal AI coach for workouts and yoga.",
      },
      { property: "og:title", content: "PoseFit AI — Real-time Pose & Form Coach" },
      {
        property: "og:description",
        content:
          "Real-time AI pose correction, rep counting, accuracy scoring and a personal AI coach.",
      },
    ],
  }),
  component: Landing,
});

const FEATURES = [
  {
    icon: Activity,
    title: "Real-time Pose Detection",
    body: "On-device skeleton tracking with millisecond latency — no clunky wearables.",
  },
  {
    icon: Repeat,
    title: "Smart Rep Counting",
    body: "Counts reps only when form criteria are met. Lazy reps don't make the cut.",
  },
  {
    icon: Brain,
    title: "AI Coach Feedback",
    body: "Plain-English cues the moment you break form — like a trainer in your room.",
  },
  {
    icon: LineChart,
    title: "Progress Analytics",
    body: "Accuracy trends, streaks, per-exercise breakdowns — see the gains.",
  },
];

function Landing() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 md:px-12 py-16 md:py-28">
        <div
          className="absolute -top-32 -right-32 size-[40rem] rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--primary), transparent 60%)" }}
        />
        <div
          className="absolute -bottom-40 -left-40 size-[40rem] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, var(--accent), transparent 60%)" }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-primary"
          >
            <Sparkles className="size-3.5" />
            Now with on-device pose AI
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            Train smarter with a{" "}
            <span className="gradient-text">real-time AI coach</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            PoseFit AI watches your form through your webcam, scores every rep, and
            coaches you back into perfect alignment — for strength training and yoga alike.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-wrap justify-center gap-3"
          >
            <Button asChild size="lg" className="glow-primary">
              <Link to="/workout">
                Start Workout <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/auth">Sign Up Free</Link>
            </Button>
          </motion.div>
        </div>

        {/* Visual mock */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative max-w-5xl mx-auto mt-16 glass rounded-3xl p-2 glow-primary"
        >
          <div className="aspect-video rounded-2xl bg-gradient-to-br from-secondary via-card to-secondary grid place-items-center overflow-hidden relative">
            <SkeletonMock />
            <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-background/70 text-xs font-medium">
              ● LIVE · Squat · 94% accuracy
            </div>
            <div className="absolute bottom-4 right-4 px-3 py-2 rounded-lg bg-background/70 text-xs">
              <div className="text-muted-foreground">Reps</div>
              <div className="text-2xl font-display font-semibold text-primary">12</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            Everything you need to <span className="gradient-text">train with intent</span>
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-2xl p-5 hover:translate-y-[-2px] transition-transform"
                >
                  <div className="size-10 rounded-xl bg-primary/15 text-primary grid place-items-center">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

function SkeletonMock() {
  // Simple decorative skeleton — purely visual
  const points: [number, number][] = [
    [50, 18], // head
    [42, 30], [58, 30], // shoulders
    [36, 46], [64, 46], // elbows
    [32, 60], [68, 60], // wrists
    [44, 52], [56, 52], // hips
    [42, 72], [58, 72], // knees
    [40, 88], [60, 88], // ankles
  ];
  const bones: [number, number][] = [
    [0, 1], [0, 2], [1, 2],
    [1, 3], [3, 5], [2, 4], [4, 6],
    [1, 7], [2, 8], [7, 8],
    [7, 9], [9, 11], [8, 10], [10, 12],
  ];
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
      {bones.map(([a, b], i) => (
        <line
          key={i}
          x1={points[a][0]}
          y1={points[a][1]}
          x2={points[b][0]}
          y2={points[b][1]}
          stroke="var(--primary)"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.9"
        />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.4" fill="var(--primary)" />
      ))}
    </svg>
  );
}
