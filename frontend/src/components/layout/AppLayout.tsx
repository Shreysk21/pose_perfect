import { Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Home,
  Dumbbell,
  BarChart3,
  Trophy,
  BookOpen,
  User,
  LogOut,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/workout", label: "Workout", icon: Dumbbell },
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/coach", label: "Coach Tips", icon: BookOpen },
  { to: "/profile", label: "Profile", icon: User },
];

export function AppLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <div className="min-h-screen flex w-full bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
        <Link to="/" className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="size-9 rounded-xl bg-primary/15 grid place-items-center glow-primary">
            <Sparkles className="size-5 text-primary" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold">PoseFit</div>
            <div className="text-[10px] uppercase tracking-widest text-primary">AI Coach</div>
          </div>
        </Link>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map((n) => {
            const Icon = n.icon;
            const active = isActive(n.to, n.exact);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/15 text-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                )}
              >
                <Icon className="size-4" />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-sidebar-border text-xs text-muted-foreground">
          v0.1 · Demo build
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4 md:px-6 glass">
          <div className="md:hidden flex items-center gap-2">
            <div className="size-7 rounded-lg bg-primary/15 grid place-items-center">
              <Sparkles className="size-4 text-primary" />
            </div>
            <span className="font-display font-semibold">PoseFit</span>
          </div>
          <div className="hidden md:block text-sm text-muted-foreground">
            {greeting()}, {user?.name?.split(" ")[0] ?? "athlete"} 👋
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-full pl-2 pr-3 py-1 hover:bg-secondary transition-colors">
                <div className="size-8 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-sm font-semibold text-primary-foreground">
                  {(user?.name ?? "G").slice(0, 1).toUpperCase()}
                </div>
                <span className="hidden sm:inline text-sm font-medium">
                  {user?.name ?? "Guest"}
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => navigate({ to: "/profile" })}>
                <User className="size-4 mr-2" /> Profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => {
                  logout();
                  navigate({ to: "/auth" });
                }}
              >
                <LogOut className="size-4 mr-2" /> Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 min-w-0 overflow-x-hidden pb-20 md:pb-0">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-border flex justify-around py-2">
        {nav.slice(0, 5).map((n) => {
          const Icon = n.icon;
          const active = isActive(n.to, n.exact);
          return (
            <Link
              key={n.to}
              to={n.to}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="size-5" />
              {n.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}
