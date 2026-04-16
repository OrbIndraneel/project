import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, MapPin, PlusCircle, QrCode, Navigation,
  Upload, Check, Target, X, Heart, Shield, Clock, Phone, Stethoscope, ChevronRight, UserRound,
  AlertTriangle, CheckCircle
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { cn } from "../../lib/utils";
import { DashboardSkeleton } from "../../components/ui/SkeletonLoader";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, delay, ease: "easeOut" },
});

export function VolunteerDashboard() {
  const { user, tasks, applyToTask, completeTask, loading } = useAppContext();
  const [selectedTask, setSelectedTask] = useState(null);
  const [showNav, setShowNav] = useState(null);
  const [uploading, setUploading] = useState(false);

  if (loading) return <DashboardSkeleton />;
  if (!user) return null;

  const myTasks = tasks.filter(t => t.assignedVolunteers?.includes(user.id) && t.status !== 'verified');
  const availableTasks = tasks.filter(t => !t.assignedVolunteers?.includes(user.id) && t.status === 'available');

  const handleApply = (taskId) => {
    applyToTask(taskId);
    alert("Mission Accepted: Coordinates uploaded to your navigation system.");
  };

  const handleComplete = (taskId) => {
    setUploading(true);
    setTimeout(() => {
      completeTask(taskId, "proof_image_url");
      setUploading(false);
      alert("HQ: Mission proof verified. QR Code for final handover is now active.");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] -mt-10 -mx-4 sm:-mx-6 lg:-mx-8 pb-20 font-[Inter,system-ui,sans-serif]">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-32 px-6 sm:px-10 lg:px-16 bg-gradient-to-br from-[#e0f2f1] via-[#e8f4f3] to-white overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <motion.div {...fadeUp(0)} className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm border border-slate-100 text-secondary text-[11px] font-black uppercase tracking-widest mb-6">
              <Shield className="h-3.5 w-3.5" /> Certified Responder
            </div>
            <h1 className="text-4xl md:text-[3.2rem] font-black text-primary leading-[1.1]">
              Welcome back, <br className="hidden md:block"/>
              <span className="text-secondary">{user.name.split(" ")[0]}</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium mt-6 max-w-xl leading-relaxed">
              Your dedication makes a difference. Ready for your next assignment? Monitor active tasks or discover new opportunities below.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="grid grid-cols-2 w-full sm:w-auto sm:flex gap-4 md:gap-6">
             <div className="bg-white p-5 sm:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 text-center sm:min-w-[140px] hover:-translate-y-1 transition-transform">
                <div className="h-12 w-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-secondary" />
                </div>
                <p className="text-3xl font-black text-primary">{user.completedTasks}</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">Completed</p>
             </div>
             <div className="bg-white p-5 sm:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 text-center sm:min-w-[140px] hover:-translate-y-1 transition-transform">
                <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-black text-secondary">{user.points}</p>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">Impact Score</p>
             </div>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-[60px] md:h-[100px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C150.71,6.84,263.69,67.23,321.39,56.44Z" className="fill-[#f8fafc]"></path>
          </svg>
        </div>
      </section>

      {/* 2. LIVE ENGAGEMENTS (Card Grid) */}
      <section className="relative z-10 py-16 px-6 sm:px-10 lg:px-16 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center md:text-left mb-12">
             <h2 className="text-3xl font-black text-primary flex items-center justify-center md:justify-start gap-3">
               <Activity className="h-7 w-7 text-secondary" /> Live Engagements
             </h2>
             <p className="text-slate-500 font-medium mt-3">Track and manage your actively assigned tasks.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {myTasks.map((task, i) => (
              <motion.div key={task.id} {...fadeUp(i * 0.1)} className="group bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex gap-2">
                     <span className={cn(
                       "flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full",
                       task.type === 'emergency' ? "bg-red-50 text-red-600" : "bg-green-50 text-secondary"
                     )}>
                       {task.type === 'emergency' ? <AlertTriangle className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
                       {task.type}
                     </span>
                     <span className="text-[10px] flex items-center gap-1 font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-100 text-slate-500">
                        <Clock className="h-3 w-3" /> {task.status}
                     </span>
                  </div>
                  <button onClick={() => setShowNav(task)} className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:text-primary hover:bg-slate-100 transition-colors">
                    <Navigation className="h-4.5 w-4.5" />
                  </button>
                </div>

                <h3 className="text-xl font-black text-primary mb-3 group-hover:text-secondary transition-colors">{task.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">{task.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                   {task.requiredSkills?.map(s => (
                     <span key={s} className="px-3 py-1.5 rounded-lg bg-slate-50 text-[11px] font-bold text-slate-600">{s}</span>
                   ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                   {task.status === "accepted" && task.type === "emergency" && (
                     <button 
                       disabled={uploading}
                       onClick={() => handleComplete(task.id)}
                       className="flex-1 h-12 bg-secondary text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#205e5e] transition-colors shadow-md shadow-secondary/20"
                     >
                       {uploading ? "Uploading Proof..." : <><Upload className="h-4.5 w-4.5" /> Complete & Verify</>}
                     </button>
                   )}

                   {(task.status === "completed" || (task.status === "accepted" && task.type === "normal")) && (
                     <button 
                        onClick={() => setSelectedTask(task)}
                        className="flex-1 h-12 bg-primary text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#20363e] transition-colors shadow-md shadow-primary/20"
                      >
                       <QrCode className="h-4.5 w-4.5" /> Handover QR Code
                     </button>
                   )}
                </div>
              </motion.div>
            ))}

            {myTasks.length === 0 && (
              <div className="col-span-full py-20 bg-white rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-slate-300" />
                </div>
                <p className="text-xl font-black text-primary mb-2">You have no active assignments.</p>
                <p className="text-slate-500 font-medium">Browse opportunities below to get started.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. AVAILABLE OPPORTUNITIES (Service Cards) */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 bg-white border-y border-slate-100 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <span className="text-secondary font-black tracking-[0.2em] uppercase text-xs mb-3 block">Discover</span>
             <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">Available Needs</h2>
             <p className="text-slate-500 font-medium max-w-xl mx-auto">Review tasks currently requiring assistance in your area.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
             {availableTasks.map((task, i) => (
               <motion.div key={task.id} {...fadeUp(i * 0.1)} className="bg-[#f8fafc] rounded-[2rem] p-8 text-center hover:bg-[#f1f5f9] transition-colors duration-300 group flex flex-col">
                  <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Target className="h-7 w-7 text-secondary" />
                  </div>

                  <h4 className="text-xl font-black text-primary mb-3">{task.title}</h4>
                  
                  <p className="text-[13px] text-slate-500 font-medium flex items-center justify-center gap-1.5 mb-6">
                    <MapPin className="h-4 w-4 text-secondary" /> {task.location?.name} ({task.distance} km)
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-8 mt-auto">
                    {task.requiredSkills?.map(s => (
                      <span key={s} className="px-3 py-1.5 rounded-full bg-white text-[10px] font-bold text-slate-500 border border-slate-100 shadow-sm">
                        {s}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => handleApply(task.id)}
                    className="w-full h-12 bg-white text-primary border-2 border-slate-200 hover:border-secondary hover:text-secondary font-bold rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    Accept Need <ChevronRight className="h-4 w-4" />
                  </button>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT / INFO SECTION */}
      <section className="py-24 px-6 sm:px-10 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp(0)} className="order-2 lg:order-1 relative">
             <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2940&auto=format&fit=crop" alt="Medical team" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-primary/10" />
             </div>
             {/* Floating Badge */}
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-[2rem] shadow-xl max-w-[200px] border border-slate-50">
               <div className="flex items-center gap-3 mb-2">
                 <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center"><Stethoscope className="h-5 w-5 text-secondary" /></div>
                 <div>
                   <p className="text-xl font-black text-primary">24/7</p>
                 </div>
               </div>
               <p className="text-[11px] font-bold text-slate-400 leading-tight">Always active coordination</p>
             </div>
          </motion.div>
          <motion.div {...fadeUp(0.2)} className="order-1 lg:order-2">
            <span className="text-secondary font-black tracking-[0.2em] uppercase text-xs mb-3 block">Our Commitment</span>
            <h2 className="text-3xl md:text-5xl font-black text-primary mb-6 leading-[1.1]">
              Compassionate care, seamlessly coordinated.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              ResQMate bridges the gap between those in urgent need and the dedicated professionals equipped to help. We build infrastructure that guarantees rapid response, verified trust, and measurable impact.
            </p>
            <ul className="space-y-4">
              {["Verified Medical & Logistics Teams", "Real-time Field Operations", "Secure Verification System"].map((li, i) => (
                <li key={i} className="flex items-center gap-3 font-semibold text-primary">
                  <div className="h-6 w-6 rounded-full bg-green-50 flex items-center justify-center text-secondary">
                    <Check className="h-3 w-3" />
                  </div>
                  {li}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>


      {/* MODALS */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-primary/40 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-white w-full max-w-sm rounded-[2rem] p-10 text-center relative shadow-2xl">
              <button onClick={() => setSelectedTask(null)} className="absolute top-6 right-6 h-8 w-8 bg-slate-50 flex items-center justify-center rounded-full text-slate-400 hover:text-primary transition-colors">
                 <X className="h-4 w-4" />
              </button>
              <div className="mb-6">
                 <div className="h-20 w-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-green-100">
                    <QrCode className="h-8 w-8 text-secondary" />
                 </div>
                 <h3 className="text-2xl font-black text-primary">Field Verification</h3>
                 <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-2">Show this to coordinator</p>
              </div>
              <div className="p-6 bg-white rounded-3xl border-2 border-slate-100 shadow-inner aspect-square flex items-center justify-center mb-6">
                  <div className="relative">
                     <div className="h-40 w-40 bg-white border border-slate-100 flex items-center justify-center px-2 rounded-xl">
                       <div className="w-full h-full bg-[repeating-conic-gradient(#006400_0%_25%,#fff_0%_50%)] bg-[length:12px_12px] opacity-70" />
                     </div>
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-10 w-10 bg-white rounded-lg shadow-lg flex items-center justify-center">
                           <Check className="h-5 w-5 text-secondary stroke-[4px]" />
                        </div>
                     </div>
                  </div>
              </div>
            </motion.div>
          </div>
        )}

        {showNav && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-primary/40 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="bg-white w-full max-w-md rounded-[2rem] overflow-hidden shadow-2xl">
               <div className="h-56 bg-slate-100 relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=3274&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="Map Route" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 bg-secondary rounded-full shadow-[0_0_0_6px_rgba(43,123,123,0.2)] animate-pulse" />
                  <button onClick={() => setShowNav(null)} className="absolute top-4 right-4 h-9 w-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md text-primary">
                     <X className="h-4 w-4" />
                  </button>
               </div>
               <div className="p-8">
                  <h3 className="text-xl font-black text-primary mb-1">Active Route</h3>
                  <p className="text-sm text-slate-500 font-medium">Destination: {showNav.location?.name}</p>
                  
                  <div className="mt-8 space-y-5">
                     <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center text-secondary">
                           <Navigation className="h-4 w-4" />
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Estimated Time</p>
                           <p className="text-sm text-primary font-bold">12 mins / {showNav.distance} km</p>
                        </div>
                     </div>
                  </div>
                  
                  <button onClick={() => setShowNav(null)} className="w-full h-12 bg-secondary text-white font-bold rounded-xl mt-6 shadow-md hover:bg-[#205e5e] transition-colors">
                     Start Navigation
                  </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
