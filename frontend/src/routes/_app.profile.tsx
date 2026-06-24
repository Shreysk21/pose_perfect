import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/profile")({
  head: () => ({ meta: [{ title: "Profile · PoseFit AI" }] }),
  component: Profile,
});

function Profile() {
  const user = useAppStore((s) => s.user);
  const login = useAppStore((s) => s.login);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    heightCm: user?.heightCm?.toString() ?? "",
    weightKg: user?.weightKg?.toString() ?? "",
  });

  function save(e: React.FormEvent) {
    e.preventDefault();
    // TODO: replace with real API call (PATCH /me)
    login({
      name: form.name,
      email: form.email,
      heightCm: form.heightCm ? Number(form.heightCm) : undefined,
      weightKg: form.weightKg ? Number(form.weightKg) : undefined,
    });
    toast.success("Profile updated");
  }

  return (
    <div className="p-6 md:p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold">Your profile</h1>
      <p className="text-muted-foreground mt-1">Keep your stats accurate for better coaching.</p>

      <div className="mt-8 glass rounded-2xl p-6 flex items-center gap-4">
        <div className="size-16 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-2xl font-display font-bold text-primary-foreground">
          {(form.name || "G").slice(0, 1).toUpperCase()}
        </div>
        <div>
          <div className="text-xl font-semibold">{form.name || "Guest"}</div>
          <div className="text-sm text-muted-foreground">{form.email || "Not signed in"}</div>
        </div>
      </div>

      <form onSubmit={save} className="mt-6 glass rounded-2xl p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="h">Height (cm)</Label>
            <Input id="h" type="number" value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="w">Weight (kg)</Label>
            <Input id="w" type="number" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: e.target.value })} />
          </div>
        </div>
        <Button type="submit" className="glow-primary">Save changes</Button>
      </form>
    </div>
  );
}
