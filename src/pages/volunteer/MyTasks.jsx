import { useState } from "react";
import { Camera, MapPin, Navigation, QrCode, Lock, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useAppContext } from "../../context/AppContext";
import { EmptyState } from "../../components/ui/empty-state";
import { cn } from "../../lib/utils";
import { TaskCardSkeleton } from "../../components/ui/SkeletonLoader";

export function MyTasks() {
  const { tasks, user, updateTaskStatus, verifyTaskQR, loading } = useAppContext();
  
  const myTasks = tasks.filter(t => ['accepted', 'in-progress', 'completed', 'verified'].includes(t.status));

  const [qrModal, setQrModal] = useState({ open: false, task: null });
  const [uploadModal, setUploadModal] = useState({ open: false, task: null });

  if (loading) {
    return (
      <div className="space-y-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-6">
          <div className="space-y-2">
            <div className="h-10 w-56 bg-slate-100 rounded-xl animate-pulse" />
            <div className="h-5 w-80 bg-slate-100 rounded-lg animate-pulse" />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => <TaskCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const getLifecycleProgress = (status) => {
     switch(status) {
        case 'accepted': return 25;
        case 'in-progress': return 50;
        case 'completed': return 80;
        case 'verified': return 100;
        default: return 0;
     }
  };

  const handleAction = (task) => {
     if (task.status === 'accepted') {
        updateTaskStatus(task.id, 'in-progress');
     } else if (task.status === 'in-progress') {
        if (task.type === 'normal') {
           setQrModal({ open: true, task });
        } else {
           setUploadModal({ open: true, task });
        }
     } else if (task.status === 'completed') {
        setQrModal({ open: true, task });
     }
  };

  const completeUpload = () => {
     if (!uploadModal.task) return;
     const t = uploadModal.task;
     updateTaskStatus(t.id, 'completed');
     setUploadModal({ open: false, task: null });
     setQrModal({ open: true, task: { ...t, status: 'completed' } });
  };

  const verifyQR = (task) => {
     verifyTaskQR(task.id, user.id);
     setQrModal({ open: false, task: null });
  };

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-primary">Active Operations</h1>
          <p className="text-muted-foreground text-lg mt-2">Manage your accepted workflow and definitively report task completion.</p>
        </div>
      </div>

      {myTasks.length === 0 ? (
         <div className="pt-12">
           <EmptyState 
              title="No Active Assignments" 
              description="You currently don't have any tasks in progress. Accept tasks from the discovery board."
           />
         </div>
      ) : (
         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
               {myTasks.map((task, i) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="h-full"
                  >
                     <Card className={cn(
                        "h-full flex flex-col transition-all duration-300 relative group overflow-hidden shadow-sm",
                        task.status === 'verified' ? "opacity-60 grayscale hover:grayscale-0" : "hover:shadow-[0_20px_40px_-15px_rgba(43,123,123,0.15)] hover:-translate-y-1"
                     )}>
                        {/* Status Gradient Line */}
                        <div className={cn(
                           "absolute top-0 left-0 w-full h-1.5", 
                           task.status === 'verified' ? "bg-secondary" : task.type === 'emergency' ? "bg-gradient-to-r from-destructive to-dark-red" : "bg-gradient-to-r from-accent to-secondary"
                        )}/>

                        <CardHeader className="pb-4 pt-6">
                           <div className="flex justify-between items-start mb-3 w-full">
                              <Badge variant={task.type === 'emergency' ? 'emergency' : 'normal'} className="uppercase shadow-sm text-[10px] tracking-widest">
                                 {task.type}
                              </Badge>
                              <Badge variant="outline" className={cn("capitalize border text-xs shadow-sm bg-muted/50", task.status === 'verified' ? "text-secondary border-secondary/30" : "text-primary border-primary/20", task.status === 'completed' && "text-accent border-accent/40")}>
                                 {task.status.replace('-', ' ')}
                              </Badge>
                           </div>
                           <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors pr-2">{task.title}</CardTitle>
                           
                           {/* Lifecycle Stepper / Progress */}
                           <div className="mt-5 space-y-2 bg-input/50 p-3 rounded-xl border border-border">
                              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                                 <div 
                                    className={cn("h-full rounded-full transition-all duration-500", task.status === 'verified' ? "bg-secondary" : "bg-accent")} 
                                    style={{ width: `${getLifecycleProgress(task.status)}%` }} 
                                 />
                              </div>
                              <div className="flex justify-between text-[9px] sm:text-[10px] uppercase font-bold text-muted-foreground tracking-widest px-1">
                                 <span>Accept</span>
                                 <span>Route</span>
                                 <span>Verify</span>
                                 <span>Done</span>
                              </div>
                           </div>
                        </CardHeader>
                        
                        <CardContent className="pb-5 flex-1">
                           <div className="flex items-center justify-between bg-input/50 backdrop-blur rounded-xl border border-border p-3 text-sm font-medium transition-colors hover:bg-input h-14">
                              <div className="flex items-center gap-3 overflow-hidden">
                                 <div className="bg-white p-1.5 rounded-lg shadow-sm border text-secondary shrink-0">
                                    <MapPin className="h-4 w-4" />
                                 </div>
                                 <span className="truncate text-sm font-bold text-foreground">{task.location.name}</span>
                              </div>
                              <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg shadow-sm shrink-0 ml-2 hover:bg-secondary hover:text-white hover:border-transparent">
                                 <Navigation className="h-3 w-3" />
                              </Button>
                           </div>
                        </CardContent>

                        <CardFooter className="p-5 bg-input/50 border-t mt-auto">
                           {task.status === 'accepted' && (
                              <Button className="w-full rounded-xl h-12 shadow-md hover:bg-secondary hover:text-white" variant="outline" onClick={() => handleAction(task)}>
                                 Mark En Route Target
                              </Button>
                           )}
                           {task.status === 'in-progress' && (
                              <Button className="w-full rounded-xl h-12 shadow-lg hover:-translate-y-0.5 transition-transform font-bold text-[15px]" variant={task.type === 'emergency' ? 'destructive' : 'default'} onClick={() => handleAction(task)}>
                                 {task.type === 'normal' ? 'Show Validation QR Code' : 'Drop Operational Evidence'}
                              </Button>
                           )}
                           {task.status === 'completed' && (
                              <Button className="w-full rounded-xl h-12 shadow-lg bg-accent text-white hover:bg-secondary hover:-translate-y-0.5 transition-all font-bold" onClick={() => handleAction(task)}>
                                 <QrCode className="mr-2 h-4 w-4" /> Finalize Verification
                              </Button>
                           )}
                           {task.status === 'verified' && (
                              <div className="w-full bg-white border border-secondary/20 shadow-sm rounded-xl flex items-center justify-center py-3 text-sm font-black text-secondary">
                                 <CheckCircle2 className="h-5 w-5 mr-2" />
                                 Task Complete (+{task.points} PTS)
                              </div>
                           )}
                        </CardFooter>
                     </Card>
                  </motion.div>
               ))}
            </AnimatePresence>
         </div>
      )}

      {/* Enhanaced QR Modal */}
      {qrModal.open && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             className="bg-card rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm flex flex-col items-center text-center overflow-hidden relative border"
           >
              {qrModal.task.type === 'emergency' && qrModal.task.status === 'in-progress' ? (
                 <>
                  {/* Locked State for Emergency before upload */}
                  <div className="h-16 w-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-sm ring-4 ring-destructive/5">
                     <Lock className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-black mb-2 text-primary">Terminal Locked</h3>
                  <p className="text-sm text-destructive font-medium mb-8">Emergency workflows strictly mandate photo evidence prior to code sequence generation.</p>
                 </>
              ) : (
                 <>
                  {/* Ready State */}
                  <h3 className="text-2xl font-black mb-1 text-primary">Verification Scan</h3>
                  <p className="text-sm text-muted-foreground mb-8">Present this dynamic temporal code to a stationed coordinator.</p>
                  
                  <div className="w-56 h-56 bg-white border-4 border-accent shadow-2xl rounded-3xl mb-8 flex justify-center items-center relative overflow-hidden ring-4 ring-accent/10">
                     <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
                     <QrCode className="h-40 w-40 text-primary" strokeWidth={1} />
                  </div>
                 </>
              )}

              <div className="flex gap-4 w-full">
                 <Button variant="outline" className="flex-1 rounded-xl h-12 shadow-sm font-bold" onClick={() => setQrModal({ open: false, task: null })}>Close Matrix</Button>
                 {!(qrModal.task.type === 'emergency' && qrModal.task.status === 'in-progress') && (
                    <Button className="flex-1 rounded-xl h-12 bg-accent hover:bg-secondary text-white shadow-lg font-bold" onClick={() => verifyQR(qrModal.task)}>
                       Scan Complete
                    </Button>
                 )}
              </div>
           </motion.div>
         </div>
      )}

      {/* Upload Proof Modal */}
      {uploadModal.open && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4">
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="bg-card rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-md flex flex-col items-center text-center border relative overflow-hidden"
           >
              <div className="h-16 w-16 bg-gradient-to-br from-destructive to-dark-red text-white rounded-full flex items-center justify-center mb-6 shadow-xl ring-4 ring-destructive/20 border-4 border-white z-10">
                 <Camera className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black mb-2 text-primary z-10">Document Action</h3>
              <p className="text-sm text-muted-foreground mb-8 z-10 font-medium">Transmit a visual confirmation of the secured sector.</p>
              
              <div className="w-full h-44 border-2 border-dashed border-border rounded-2xl mb-8 p-4 hover:bg-input transition-colors cursor-pointer flex flex-col items-center justify-center bg-input/50 z-10 group">
                 <Button variant="outline" className="mb-3 shadow-sm rounded-full group-hover:bg-primary group-hover:text-white transition-colors border-transparent bg-white h-10 px-6">Engage Camera Module</Button>
                 <span className="text-xs text-muted-foreground font-bold tracking-widest uppercase">Browse Archives</span>
              </div>

              <div className="flex gap-4 w-full z-10">
                 <Button variant="outline" className="flex-1 h-14 rounded-xl shadow-sm text-muted-foreground hover:text-foreground font-bold" onClick={() => setUploadModal({ open: false, task: null })}>Abort</Button>
                 <Button className="flex-[2] h-14 rounded-xl shadow-lg border-0 bg-primary hover:bg-secondary text-white font-bold" onClick={completeUpload}>Transmit Protocol</Button>
              </div>
           </motion.div>
         </div>
      )}
    </div>
  );
}
