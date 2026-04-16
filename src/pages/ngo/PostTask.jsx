import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowLeft, Zap, Shield, Plus, X } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { useAppContext } from "../../context/AppContext";
import { cn } from "../../lib/utils";

// Glass input component for consistency
function FormField({ label, hint, children }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-black uppercase tracking-wider text-muted-foreground">{label}</label>
        {hint && <span className="text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-full font-bold border border-primary/20">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const inputClass = "w-full bg-white/50 backdrop-blur-md border border-white/60 rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all text-sm font-medium shadow-sm hover:bg-white/70";

export function PostTask() {
  const navigate = useNavigate();
  const { createTask } = useAppContext();
  const [taskType, setTaskType] = useState('normal');
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");

  const addSkill = (e) => {
    e?.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTask = {
      title: formData.get('title'),
      description: formData.get('description'),
      type: taskType,
      status: 'available',
      location: { name: formData.get('location'), lat: 0, lng: 0 },
      requiredSkills: skills,
      tags: [],
      volunteersNeeded: parseInt(formData.get('volunteersNeeded')),
      volunteersAssigned: 0,
      points: taskType === 'emergency' ? 500 : 100,
      distance: "1.0",
      match: 100
    };
    createTask(newTask);
    alert("HQ: New Mission successfully published to the volunteer network.");
    navigate('/ngo');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="h-11 w-11 flex items-center justify-center rounded-full bg-white/50 border border-white/60 backdrop-blur-md shadow-sm hover:bg-white/80 transition-all text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-black tracking-tight text-primary">Deploy New Mission</h1>
          <p className="text-muted-foreground font-medium mt-0.5">Broadcast parameters to appropriately skilled volunteers.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Classification Toggle */}
        <Card className="overflow-hidden">
          <CardContent className="p-6 space-y-4">
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Mission Classification</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setTaskType('normal')}
                className={cn(
                  "rounded-2xl border-2 p-6 text-center transition-all duration-300 cursor-pointer",
                  taskType === 'normal'
                    ? 'border-accent bg-accent/10 shadow-inner shadow-accent/20'
                    : 'border-white/50 bg-white/30 hover:border-accent/40 hover:bg-accent/5'
                )}
              >
                <div className="h-10 w-10 mx-auto mb-3 rounded-xl flex items-center justify-center bg-accent/10 text-accent">
                  <Shield className="h-5 w-5" />
                </div>
                <h3 className={cn("font-black text-lg", taskType === 'normal' ? 'text-secondary' : 'text-foreground')}>
                  Standard Relief
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5 leading-snug">Routine community volunteering or logistical support.</p>
              </button>

              <button
                type="button"
                onClick={() => setTaskType('emergency')}
                className={cn(
                  "rounded-2xl border-2 p-6 text-center transition-all duration-300 cursor-pointer",
                  taskType === 'emergency'
                    ? 'border-destructive bg-destructive/10 shadow-inner shadow-destructive/20'
                    : 'border-white/50 bg-white/30 hover:border-destructive/40 hover:bg-destructive/5'
                )}
              >
                <div className="h-10 w-10 mx-auto mb-3 rounded-xl flex items-center justify-center bg-destructive/10 text-destructive">
                  <Zap className="h-5 w-5 fill-destructive" />
                </div>
                <h3 className={cn("font-black text-lg", taskType === 'emergency' ? 'text-destructive' : 'text-foreground')}>
                  Critical Emergency
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5 leading-snug">Urgent deployment requiring immediate response protocols.</p>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Core Fields */}
        <Card>
          <CardContent className="p-6 space-y-6">
            <FormField label="Mission Target">
              <input name="title" placeholder="e.g. Flood Relief Rescue Assist" required className={inputClass} />
            </FormField>

            <FormField label="Situation Description">
              <textarea
                name="description"
                className={cn(inputClass, "min-h-[120px] resize-y rounded-xl")}
                placeholder="Detail the exact ongoing circumstances."
                required
              />
            </FormField>

            <FormField label="Location Coordinates" hint="GPS Required">
              <div className="flex gap-2">
                <input name="location" placeholder="Address or Drop Pin" required className={cn(inputClass, "flex-1")} />
                <button type="button" className="flex items-center gap-2 px-4 py-3 bg-secondary/10 hover:bg-secondary/20 border border-secondary/30 text-secondary font-bold rounded-xl transition-all text-sm">
                  <MapPin className="h-4 w-4" /> Locate
                </button>
              </div>
              {/* Map Placeholder */}
              <div
                className="h-32 rounded-2xl w-full flex items-center justify-center border border-white/40 shadow-inner overflow-hidden mt-2 relative"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=3274&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-primary/40 backdrop-blur-[1px]" />
                <div className="relative z-10 bg-black/50 px-4 py-2 rounded-full text-white font-black text-xs tracking-widest uppercase backdrop-blur-sm border border-white/20">
                  Simulated Map Rendering
                </div>
              </div>
            </FormField>
          </CardContent>
        </Card>

        {/* Personnel & Skills */}
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField label="Personnel Cap">
                <input name="volunteersNeeded" type="number" min="1" placeholder="e.g. 5" required className={inputClass} />
              </FormField>

              <FormField label="Required Skillsets">
                <div className="flex gap-2">
                  <input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Type and press enter"
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                    className={cn(inputClass, "flex-1")}
                  />
                  <button type="button" onClick={addSkill} className="px-4 py-3 bg-secondary/10 hover:bg-secondary/20 border border-secondary/30 text-secondary font-bold rounded-xl transition-all text-sm">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3 p-3 min-h-[44px] border border-white/40 rounded-xl bg-white/20 backdrop-blur-sm">
                  {skills.length === 0 && (
                    <span className="text-xs text-muted-foreground italic my-auto mx-1">No specific skills required.</span>
                  )}
                  {skills.map(skill => (
                    <Badge
                      key={skill}
                      className="cursor-pointer bg-primary/10 text-primary hover:bg-destructive hover:text-white transition-all py-1.5 px-3 rounded-full flex items-center gap-1.5 font-bold border border-primary/20"
                      onClick={() => setSkills(skills.filter(s => s !== skill))}
                    >
                      {skill} <X className="h-3 w-3" />
                    </Badge>
                  ))}
                </div>
              </FormField>
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <Button
          type="submit"
          className="w-full h-16 text-lg font-black shadow-2xl rounded-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 hover:shadow-primary/30 hover:scale-[1.01] transition-all duration-300 border-0"
        >
          Broadcast Mission to Network <Zap className="ml-3 h-5 w-5 fill-white" />
        </Button>
      </form>
    </div>
  );
}
