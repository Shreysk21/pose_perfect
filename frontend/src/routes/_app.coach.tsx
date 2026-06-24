import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { COACH_TIPS } from "@/lib/mockData";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/coach")({
  head: () => ({ meta: [{ title: "Coach Tips · PoseFit AI" }] }),
  component: Coach,
});

const riskStyle = {
  Low: "bg-success/15 text-success border-success/30",
  Medium: "bg-warning/15 text-warning border-warning/30",
  High: "bg-destructive/15 text-destructive border-destructive/30",
};

function Coach() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return COACH_TIPS.filter(
      (t) =>
        t.pose.toLowerCase().includes(s) ||
        t.mistake.toLowerCase().includes(s) ||
        t.correction.toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">Coach Knowledge Base</h1>
        <p className="text-muted-foreground mt-1">
          Common form mistakes, corrections, and injury-prevention tips.
        </p>
      </div>

      <div className="relative mt-6">
        <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by exercise or mistake…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="pl-9 h-11"
        />
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {filtered.map((t, i) => (
          <div key={i} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs uppercase tracking-wider text-primary">{t.pose}</div>
                <h3 className="font-semibold mt-1">{t.mistake}</h3>
              </div>
              <span
                className={cn(
                  "text-[10px] px-2 py-1 rounded-md border font-semibold flex items-center gap-1",
                  riskStyle[t.risk],
                )}
              >
                <ShieldAlert className="size-3" /> {t.risk}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{t.correction}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground col-span-full text-center py-12">
            No tips match "{q}".
          </p>
        )}
      </div>
    </div>
  );
}
