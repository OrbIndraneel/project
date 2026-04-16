import { AlertCircle, Zap, ShieldQuestion, Check, X, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { useAppContext } from "../../context/AppContext";
import { EmptyState } from "../../components/ui/empty-state";
import { cn } from "../../lib/utils";
import { TaskListSkeleton } from "../../components/ui/SkeletonLoader";

export function Alerts() {
  const { alerts, dismissAlert, loading } = useAppContext();

  if (loading) {
    return (
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="space-y-2">
            <div className="h-7 w-40 bg-slate-100 rounded-xl animate-pulse" />
            <div className="h-4 w-64 bg-slate-100 rounded-lg animate-pulse" />
          </div>
        </div>
        <TaskListSkeleton rows={5} />
      </div>
    );
  }

  const sortedAlerts = [...alerts].sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    const priority = { emergency: 3, opportunity: 2, help: 1 };
    return (priority[b.type] || 0) - (priority[a.type] || 0);
  }).filter(a => !a.read);

  const typeConfig = {
    emergency: {
      icon: AlertCircle,
      gradient: "from-destructive to-[#90112F]",
      border: "border-destructive/40",
      badge: "emergency",
      glow: "shadow-destructive/10",
    },
    opportunity: {
      icon: Zap,
      gradient: "from-accent to-secondary",
      border: "border-accent/30",
      badge: "secondary",
      glow: "shadow-accent/10",
    },
    help: {
      icon: ShieldQuestion,
      gradient: "from-primary to-secondary",
      border: "border-primary/30",
      badge: "secondary",
      glow: "shadow-primary/10",
    },
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Bell className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-primary">Active Alerts</h1>
            <p className="text-muted-foreground font-medium mt-0.5">Critical system alerts and community broadcast messages.</p>
          </div>
        </div>
        {sortedAlerts.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 backdrop-blur-md shadow-sm">
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest text-destructive">{sortedAlerts.length} Active</span>
          </div>
        )}
      </div>

      {sortedAlerts.length === 0 ? (
        <EmptyState
          icon={Check}
          title="All Caught Up"
          description="You have zero active alerts. Return to the dashboard to monitor new incoming tasks."
          className="mt-12"
        />
      ) : (
        <div className="grid gap-4 mt-2">
          <AnimatePresence>
            {sortedAlerts.map((alert) => {
              const cfg = typeConfig[alert.type] || typeConfig.help;
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={alert.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card className={cn("overflow-hidden border shadow-lg transition-all hover:shadow-xl group", cfg.border, cfg.glow)}>
                    <div className="flex flex-col sm:flex-row h-full">
                      {/* Color Side Strip */}
                      <div className={cn("bg-gradient-to-b p-6 flex items-center justify-center min-w-[90px] rounded-l-3xl", cfg.gradient)}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <CardContent className="p-5 flex-1 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant={cfg.badge} className="uppercase text-[10px] tracking-widest font-black px-3">
                              {alert.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground font-medium">{alert.timestamp}</span>
                          </div>
                          <h3 className="font-black text-lg text-foreground">{alert.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">{alert.description}</p>
                        </div>
                        <button
                          onClick={() => dismissAlert(alert.id)}
                          className="flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center bg-white/60 hover:bg-destructive hover:text-white text-muted-foreground border border-white/50 shadow-sm transition-all md:opacity-0 group-hover:opacity-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
