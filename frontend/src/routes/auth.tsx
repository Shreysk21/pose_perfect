import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Sign in · PoseFit AI" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    heightCm: "",
    weightKg: "",
  });
  const login = useAppStore((s) => s.login);
  const navigate = useNavigate();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: replace with real API call (FastAPI /auth/login or /auth/signup)
    login({
      name: form.name || form.email.split("@")[0] || "Athlete",
      email: form.email || "demo@posefit.ai",
      heightCm: form.heightCm ? Number(form.heightCm) : undefined,
      weightKg: form.weightKg ? Number(form.weightKg) : undefined,
    });
    navigate({ to: "/workout" });
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background text-foreground">
      <div className="hidden md:flex relative overflow-hidden bg-gradient-to-br from-secondary to-card p-12 flex-col justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-xl bg-primary/15 grid place-items-center">
            <Sparkles className="size-5 text-primary" />
          </div>
          <span className="font-display text-lg font-semibold">PoseFit AI</span>
        </Link>
        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Your <span className="gradient-text">AI form coach</span> is one rep away.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md">
            Join thousands of athletes scoring every rep with millisecond pose AI.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">© PoseFit AI · Demo build</p>
      </div>

      <div className="flex items-center justify-center p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-sm glass rounded-2xl p-8 space-y-5"
        >
          <div>
            <h1 className="text-2xl font-bold">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {mode === "login"
                ? "Sign in to continue your training."
                : "Tell us a bit about yourself."}
            </p>
          </div>

          {mode === "signup" && (
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Rivera"
                required
              />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </div>
          {mode === "signup" && (
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="h">Height (cm)</Label>
                <Input
                  id="h"
                  type="number"
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  placeholder="175"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="w">Weight (kg)</Label>
                <Input
                  id="w"
                  type="number"
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  placeholder="70"
                />
              </div>
            </div>
          )}

          <Button type="submit" className="w-full glow-primary">
            {mode === "login" ? "Sign in" : "Create account"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            {mode === "login" ? "Need an account?" : "Already have one?"}{" "}
            <button
              type="button"
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="text-primary font-medium hover:underline"
            >
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
