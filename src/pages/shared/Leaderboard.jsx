import { Trophy, Shield, Medal, Crown, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "../../components/ui/card";
import { MOCK_LEADERBOARD } from "../../data/mockData";
import { cn } from "../../lib/utils";

const podiumConfig = [
  { order: "md:order-2 md:-mt-10", color: "from-yellow-400 to-amber-500", border: "border-yellow-400/50", Icon: Crown, glow: "shadow-yellow-400/20" },
  { order: "md:order-1", color: "from-slate-400 to-slate-500", border: "border-slate-400/40", Icon: Trophy, glow: "shadow-slate-400/20" },
  { order: "md:order-3", color: "from-orange-400 to-orange-600", border: "border-orange-400/40", Icon: Star, glow: "shadow-orange-400/20" },
];

export function Leaderboard() {
  const sortedBoard = [...MOCK_LEADERBOARD].sort((a, b) => b.points - a.points);

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3 max-w-2xl mx-auto"
      >
        <div className="inline-flex h-16 w-16 bg-gradient-to-br from-accent to-secondary items-center justify-center rounded-2xl text-white mx-auto mb-2 shadow-xl shadow-accent/20">
          <Trophy className="h-8 w-8" />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-primary">Global Leaderboard</h1>
        <p className="text-muted-foreground font-medium">Recognizing the top volunteers who go above and beyond. Points are awarded based on task difficulty and response speed.</p>
      </motion.div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {sortedBoard.slice(0, 3).map((user, i) => {
          const cfg = podiumConfig[i];
          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={cn("flex flex-col items-center", cfg.order)}
            >
              <Card className={cn("w-full overflow-hidden border-2 shadow-xl", cfg.border, cfg.glow)}>
                <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                  <div className={cn("h-18 w-18 rounded-full flex items-center justify-center text-white shadow-lg bg-gradient-to-br p-4", cfg.color)}>
                    <cfg.Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Rank #{i + 1}</p>
                    <h2 className="text-xl font-black text-foreground">{user.name}</h2>
                  </div>
                  <div className="text-5xl font-black text-primary">{user.points}</div>
                  <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Impact Points</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Ranks 4+ */}
      <div className="max-w-4xl mx-auto space-y-3 mt-4">
        <h3 className="font-black text-xs uppercase tracking-widest text-muted-foreground mb-6 pl-1">— All Rankings</h3>
        {sortedBoard.slice(3).map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
          >
            <Card className="hover:shadow-md hover:-translate-y-0.5 transition-all">
              <CardContent className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 border border-white/60 font-black text-muted-foreground text-sm shadow-sm">
                    #{i + 4}
                  </div>
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary/80 to-accent flex items-center justify-center text-white font-black shadow-md text-lg">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-foreground">{user.name}</p>
                    <div className="flex items-center text-xs text-muted-foreground mt-0.5 gap-1">
                      <Shield className="h-3 w-3 text-accent" />
                      Trust Score: <span className="font-bold text-accent">{user.trustScore}%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1.5 bg-secondary/10 text-secondary px-3 py-1.5 rounded-full text-xs font-bold border border-secondary/20">
                    <Medal className="h-3 w-3" /> {user.badges?.length || 0} Badges
                  </div>
                  <div className="font-black text-xl text-primary tabular-nums">
                    {user.points}<span className="text-xs font-bold text-muted-foreground ml-1">pts</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
