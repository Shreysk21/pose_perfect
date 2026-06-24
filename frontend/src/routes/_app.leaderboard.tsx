import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Trophy, Crown } from "lucide-react";
import { LEADERBOARD } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard · PoseFit AI" }] }),
  component: Leaderboard,
});

type Range = "weekly" | "monthly" | "all";

function Leaderboard() {
  const [range, setRange] = useState<Range>("weekly");
  const key = range === "weekly" ? "weeklyScore" : range === "monthly" ? "monthlyScore" : "allTimeScore";

  const sorted = [...LEADERBOARD]
    .sort((a, b) => (b[key] as number) - (a[key] as number))
    .map((e, i) => ({ ...e, rank: i + 1 }));

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-2">
            <Trophy className="size-7 text-warning" /> Leaderboard
          </h1>
          <p className="text-muted-foreground mt-1">Compete with the PoseFit community.</p>
        </div>
        <div className="glass rounded-full p-1 flex">
          {(["weekly", "monthly", "all"] as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "px-4 py-1.5 text-sm rounded-full font-medium transition-colors capitalize",
                range === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r === "all" ? "All-Time" : r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 glass rounded-2xl overflow-hidden">
        {sorted.map((e) => (
          <div
            key={e.name}
            className={cn(
              "flex items-center gap-4 px-4 py-3 border-b border-border last:border-0",
              e.isCurrentUser && "bg-primary/10",
            )}
          >
            <div
              className={cn(
                "size-9 grid place-items-center rounded-lg font-display font-bold",
                e.rank === 1 && "bg-warning/20 text-warning",
                e.rank === 2 && "bg-muted text-foreground",
                e.rank === 3 && "bg-accent/20 text-accent",
                e.rank > 3 && "bg-secondary text-muted-foreground",
              )}
            >
              {e.rank === 1 ? <Crown className="size-4" /> : e.rank}
            </div>
            <div className="size-10 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center font-semibold text-primary-foreground">
              {e.name.slice(0, 1)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">
                {e.name}
                {e.isCurrentUser && (
                  <span className="ml-2 text-[10px] uppercase tracking-wider text-primary">You</span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">{range} score</div>
            </div>
            <div className="font-display font-bold text-lg">
              {(e[key] as number).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
