import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlusCircle, Users, Bell, TrendingUp, ArrowRight,
  Shield, CheckCircle, Heart, Activity, MapPin, 
  ClipboardList, Trash2, QrCode, X, Search, UserCheck
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { cn } from "../../lib/utils";
import { DashboardSkeleton } from "../../components/ui/SkeletonLoader";


const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay, ease: [0.21, 0.45, 0.32, 0.9] },
});

export function NgoDashboard() {
  const { user, tasks, deleteTask, verifyTaskQR, loading } = useAppContext();
  const [selectedTask, setSelectedTask] = useState(null);
  const [scannedId, setScannedId] = useState("");

  if (loading) return <DashboardSkeleton />;
  if (!user) return null;

  const myDeployments = tasks.filter(t => ["available", "accepted", "in-progress", "completed"].includes(t.status));
  const completedMissions = tasks.filter(t => t.status === "verified").length;

  const handleVerify = (taskId, volunteerId) => {
     verifyTaskQR(taskId, volunteerId);
     setSelectedTask(null);
     setScannedId("");
     // Show a professional success message
     alert(`HQ: Volunteer verified successfully. Points awarded.`);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] -mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
      
      {/* 1. HERO / ANALYTICS SECTION */}
      <section className="relative pt-20 pb-20 px-6 sm:px-10 lg:px-16 overflow-hidden bg-gradient-to-br from-[#f0f4f8] via-[#eef2f7] to-[#ffffff]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div {...fadeUp(0)} className="mb-10 text-center md:text-left">
            <h4 className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-3">Organization Command</h4>
            <h1 className="text-4xl md:text-5xl font-black text-primary leading-tight">
              Welcome, <span className="text-secondary">{user.name}</span>
            </h1>
            <p className="text-[#64748b] text-base font-medium mt-2 max-w-xl">
              Centralized platform for mission deployment and volunteer orchestration.
            </p>
          </motion.div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Total Missions", value: tasks.length, icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Active Deployments", value: myDeployments.length, icon: Activity, color: "text-secondary", bg: "bg-green-50" },
              { label: "Verified Missions", value: completedMissions, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
              { label: "Network Trust", value: "High", icon: Shield, color: "text-slate-600", bg: "bg-slate-50" },
            ].map((stat, i) => (
              <motion.div key={i} {...fadeUp(0.1 + i * 0.05)} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5">
                <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-800">{stat.value}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TASK MANAGEMENT GRID */}
      <section className="py-12 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold text-primary">Live Missions</h2>
              <p className="text-sm text-[#64748b] font-medium mt-1">Manage and verify field deployments.</p>
            </div>
            <Link to="/ngo/post">
              <button className="px-6 h-11 bg-secondary text-white font-bold rounded-xl flex items-center gap-2 hover:bg-primary transition-all shadow-lg shadow-secondary/20">
                <PlusCircle className="h-4 w-4" /> New Deployment
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence>
              {myDeployments.map((task, i) => (
                <motion.div 
                  key={task.id} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex gap-2.5">
                      <span className={cn(
                        "text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border",
                        task.type === 'emergency' ? "bg-red-50 text-red-500 border-red-100" : "bg-green-50 text-secondary border-green-100"
                      )}>
                        {task.type}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-100">
                        {task.status}
                      </span>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-black text-slate-800 mb-2">{task.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#64748b] font-medium mb-6">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" /> {task.location?.name || "Global Deployment"}
                  </div>

                  {/* Task Footer Logic */}
                  <div className="pt-5 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className="h-8 w-8 rounded-full bg-green-50 flex items-center justify-center">
                         <Users className="h-4 w-4 text-secondary" />
                       </div>
                       <span className="text-xs font-bold text-slate-600">
                         {task.volunteersAssigned || 0} / {task.volunteersNeeded} Assigned
                       </span>
                    </div>
                    
                    <div className="flex gap-2">
                      {task.status === "completed" || task.status === "accepted" ? (
                        <button 
                          onClick={() => setSelectedTask(task)}
                          className="h-9 px-4 bg-secondary text-white text-[11px] font-black rounded-lg hover:bg-primary flex items-center gap-1.5 transition-all"
                        >
                          <QrCode className="h-3.5 w-3.5" /> Scan QR
                        </button>
                      ) : (
                        <button className="h-9 px-4 bg-slate-50 text-slate-400 text-[11px] font-bold rounded-lg cursor-not-allowed">
                          Waiting for Completion
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {myDeployments.length === 0 && (
              <div className="col-span-full py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 text-center">
                <ClipboardList className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-400">No active missions deployed.</h3>
                <p className="text-sm text-slate-400 mt-1 mb-6">Broadcast your first task to recruit volunteers.</p>
                <Link to="/ngo/post">
                  <button className="px-6 h-10 bg-secondary text-white font-bold rounded-full hover:bg-primary transition-all">
                    Create Task
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. QR SCANNER SIMULATION MODAL */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#1e293b]/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative"
            >
              <button onClick={() => setSelectedTask(null)} className="absolute top-5 right-5 text-slate-300 hover:text-slate-600">
                <X className="h-6 w-6" />
              </button>

              <div className="text-center mb-8">
                <div className="h-16 w-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-black text-slate-800">Verify Volunteer</h2>
                <p className="text-sm text-slate-400 font-medium">Scanning for {selectedTask.title}</p>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                   {scannedId ? (
                     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
                       <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-3">
                         <UserCheck className="h-6 w-6" />
                       </div>
                       <p className="font-bold text-slate-700">Volunteer Found</p>
                       <p className="text-xs text-slate-400 mt-1">ID: {scannedId}</p>
                     </motion.div>
                   ) : (
                     <div className="space-y-3">
                       <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Awaiting Capture...</p>
                       <button 
                         onClick={() => setScannedId("VOL-782" + Math.floor(Math.random() * 99))}
                         className="mt-4 px-4 py-2 bg-secondary/10 text-secondary rounded-lg text-xs font-black uppercase hover:bg-secondary/20"
                       >
                         Simulate Scan
                       </button>
                     </div>
                   )}
                </div>

                <button 
                  disabled={!scannedId}
                  onClick={() => handleVerify(selectedTask.id, user.id)}
                  className={cn(
                    "w-full h-12 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                    scannedId ? "bg-secondary text-white shadow-lg hover:bg-primary" : "bg-slate-100 text-slate-300 cursor-not-allowed"
                  )}
                >
                  Verify Now <CheckCircle className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
