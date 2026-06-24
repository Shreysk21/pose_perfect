import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Flame, Heart, Dumbbell } from "lucide-react";
import { POSES } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/workout")({
  head: () => ({ meta: [{ title: "Choose an exercise · PoseFit AI" }] }),
  component: WorkoutSelect,
});

const categoryStyle: Record<string, string> = {
  strength: "bg-primary/15 text-primary",
  yoga: "bg-accent/20 text-accent",
  cardio: "bg-warning/15 text-warning",
};

const difficultyStyle: Record<string, string> = {
  Beginner: "border-success/40 text-success",
  Intermediate: "border-warning/40 text-warning",
  Advanced: "border-destructive/40 text-destructive",
};

function WorkoutSelect() {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">Pick your move</h1>
        <p className="text-muted-foreground mt-1">
          Choose an exercise or let PoseFit auto-detect what you're doing.
        </p>
      </div>

      {/* Auto-detect */}
      <Link to="/session/$poseId" params={{ poseId: "auto" }}>
        <motion.div
          whileHover={{ y: -2 }}
          className="mt-8 relative overflow-hidden rounded-2xl glass p-6 flex items-center gap-5 glow-primary"
        >
          <div className="size-14 rounded-2xl bg-primary/20 grid place-items-center text-primary">
            <Sparkles className="size-7" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold">Auto-Detect Mode</h2>
            <p className="text-sm text-muted-foreground">
              Just start moving — our AI figures out the exercise and coaches form.
            </p>
          </div>
          <span className="hidden sm:inline px-3 py-1 text-xs rounded-full bg-primary text-primary-foreground font-medium">
            Recommended
          </span>
        </motion.div>
      </Link>

      <h2 className="mt-12 text-lg font-semibold text-muted-foreground uppercase tracking-wider text-xs">
        All exercises
      </h2>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {POSES.map((p, i) => {
          const Icon =
            p.category === "yoga" ? Heart : p.category === "cardio" ? Flame : Dumbbell;
          return (
            <motion.div
              key={p.poseId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to="/session/$poseId"
                params={{ poseId: p.poseId }}
                className="block group glass rounded-2xl p-5 hover:translate-y-[-2px] transition-all"
              >
                <div className="aspect-[5/3] rounded-xl bg-gradient-to-br from-secondary to-card grid place-items-center mb-4 relative overflow-hidden">
                  <Icon className="size-12 text-primary opacity-70 group-hover:scale-110 transition-transform" />
                  <div className="absolute top-2 left-2">
                    <span className={cn("text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md font-semibold", categoryStyle[p.category])}>
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{p.poseName}</h3>
                  <span className={cn("text-[10px] px-2 py-0.5 rounded-full border", difficultyStyle[p.difficultyLevel])}>
                    {p.difficultyLevel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                  {p.description}
                </p>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
