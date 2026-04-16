import { useState } from "react";
import { MapPin, Navigation, Tag, Zap, Compass, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useAppContext } from "../../context/AppContext";
import { EmptyState } from "../../components/ui/empty-state";
import { cn } from "../../lib/utils";
import { TaskCardSkeleton } from "../../components/ui/SkeletonLoader";

export function AvailableTasks() {
  const { tasks, applyToTask, loading } = useAppContext();
  const [filter, setFilter] = useState('all'); 
  
  if (loading) {
    return (
      <div className="space-y-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-6">
          <div className="space-y-2">
            <div className="h-10 w-48 bg-slate-100 rounded-xl animate-pulse" />
            <div className="h-5 w-72 bg-slate-100 rounded-lg animate-pulse" />
          </div>
          <div className="flex gap-2">
            {[1,2,3].map(i => <div key={i} className="h-10 w-28 bg-slate-100 rounded-full animate-pulse" />)}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map(i => <TaskCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }
  
  const availableTasks = tasks.filter(t => t.status === 'available');

  const filteredTasks = availableTasks.filter(t => {
     if (filter === 'emergency') return t.type === 'emergency';
     if (filter === 'nearby') return parseFloat(t.distance) < 2.0;
     return true;
  }).sort((a, b) => {
     if (filter === 'nearby') return parseFloat(a.distance) - parseFloat(b.distance);
     return b.match - a.match;
  });

  const handleAccept = (taskId) => {
     applyToTask(taskId);
     alert('Task Accepted! You can find it in "My Tasks".');
  };

  return (
    <div className="space-y-8 w-full">
      {/* Premium Header Layout */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-primary">Task Discovery</h1>
          <p className="text-muted-foreground text-lg mt-2">Connecting you with localized tasks. <strong className="text-foreground">{filteredTasks.length}</strong> modules matching your skillset.</p>
        </div>
        
        {/* Styled Filter Buttons (Pills) */}
        <div className="flex flex-wrap gap-2">
           <Button 
             variant={filter === 'all' ? 'default' : 'outline'} 
             className={cn("rounded-full px-5 h-10 shadow-sm transition-all", filter === 'all' && "bg-secondary hover:bg-secondary/90")}
             onClick={() => setFilter('all')}
           >
              <Filter className="mr-2 h-4 w-4" /> All Active
           </Button>
           <Button 
             variant={filter === 'emergency' ? 'destructive' : 'outline'} 
             className={cn("rounded-full px-5 h-10 shadow-sm transition-all border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive", filter === 'emergency' && "bg-destructive text-white hover:bg-destructive/90")}
             onClick={() => setFilter('emergency')}
           >
              <Zap className="mr-2 h-4 w-4" /> Emergency
           </Button>
           <Button 
             variant={filter === 'nearby' ? 'default' : 'outline'} 
             className={cn("rounded-full px-5 h-10 shadow-sm transition-all text-secondary border-secondary hover:bg-secondary/10", filter === 'nearby' && "bg-secondary text-white border-transparent hover:bg-secondary/90")}
             onClick={() => setFilter('nearby')}
           >
              <Compass className="mr-2 h-4 w-4" /> Nearby <span className="ml-1 opacity-70">&lt; 2mi</span>
           </Button>
        </div>
      </div>

      {/* Grid Content Area */}
      {filteredTasks.length === 0 ? (
         <div className="pt-12">
            <EmptyState title="Zero matches acquired" description="We couldn't detect any active coordination requests utilizing these filter parameters." />
         </div>
      ) : (
         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
               {filteredTasks.map((task, i) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="h-full"
                  >
                     <Card className={cn(
                        "h-full flex flex-col transition-all duration-300 overflow-hidden group",
                        "hover:shadow-[0_20px_40px_-15px_rgba(43,123,123,0.15)] hover:-translate-y-1 relative",
                        task.type === 'emergency' && "border-destructive/30 hover:shadow-[0_20px_40px_-15px_rgba(207,34,59,0.2)]"
                     )}>
                        {/* Glow Gradient Line */}
                        <div className={cn(
                           "absolute top-0 left-0 w-full h-1.5", 
                           task.type === 'emergency' ? "bg-gradient-to-r from-destructive to-dark-red" : "bg-gradient-to-r from-accent to-secondary"
                        )}/>

                        <CardHeader className="pb-5 pt-6 relative border-b">
                           <div className="flex justify-between items-start w-full mb-3">
                              <Badge variant={task.type === 'emergency' ? 'emergency' : 'normal'} className="uppercase tracking-widest text-[10px] shadow-sm">
                                 {task.type}
                              </Badge>
                              <div className="bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-md text-accent text-xs font-black tracking-tight shadow-sm">
                                 {task.match}% Match
                              </div>
                           </div>
                           <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors pr-2">{task.title}</CardTitle>
                           <CardDescription className="line-clamp-2 mt-2 min-h-[40px] text-sm text-foreground/70">{task.description}</CardDescription>
                        </CardHeader>
                        
                        <CardContent className="py-5 flex-1 space-y-4">
                           {/* Location Pill */}
                           <div className="flex items-center bg-input/50 backdrop-blur rounded-xl border border-border p-3 text-sm font-medium transition-colors hover:bg-input">
                              <div className="bg-white p-1.5 rounded-lg shadow-sm border mr-3 text-secondary">
                                 <MapPin className="h-4 w-4" />
                              </div>
                              <span className="truncate">{task.location.name}</span>
                              <span className="text-xs font-bold text-muted-foreground ml-auto bg-muted px-2 py-1 rounded-md">{task.distance} mi</span>
                           </div>

                           {/* Volunteer Progress Bar */}
                           <div className="space-y-1.5 mt-2">
                              <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground tracking-wider">
                                 <span>Volunteers</span>
                                 <span className={task.volunteersAssigned >= task.volunteersNeeded ? "text-destructive" : "text-secondary"}>
                                    {task.volunteersAssigned} / {task.volunteersNeeded}
                                 </span>
                              </div>
                              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                 <div 
                                    className="h-full bg-secondary rounded-full" 
                                    style={{ width: `${Math.min(100, (task.volunteersAssigned / task.volunteersNeeded) * 100)}%` }} 
                                 />
                              </div>
                           </div>

                           {/* Tooling Tags */}
                           <div className="flex flex-wrap gap-1.5 pt-2">
                              {task.tags?.map(t => (
                                 <span key={t} className="text-[10px] font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-md flex items-center">
                                    {t}
                                 </span>
                              ))}
                              {task.requiredSkills.map(s => (
                                 <span key={s} className="text-[10px] uppercase font-bold bg-muted border border-border text-foreground px-2.5 py-1 rounded-md flex items-center shadow-sm">
                                    <Tag className="h-3 w-3 mr-1 text-muted-foreground" /> {s}
                                 </span>
                              ))}
                           </div>
                        </CardContent>

                        <CardFooter className="p-5 bg-input/50 border-t flex items-center justify-between mt-auto">
                           <div className="flex flex-col items-start bg-white px-3 py-1.5 border rounded-lg shadow-sm">
                              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Reward Output</span>
                              <span className="text-accent font-black text-sm">+{task.points} PTS</span>
                           </div>
                           <Button className={cn("shadow-md rounded-xl font-bold flex-1 ml-4 min-w-[120px] transition-all", task.type === 'emergency' ? "bg-destructive hover:bg-dark-red hover:shadow-destructive/40" : "bg-secondary hover:bg-primary hover:shadow-secondary/40")} onClick={() => handleAccept(task.id)}>
                              Accept <Navigation className="ml-2 h-4 w-4" />
                           </Button>
                        </CardFooter>
                     </Card>
                  </motion.div>
               ))}
            </AnimatePresence>
         </div>
      )}
    </div>
  );
}
