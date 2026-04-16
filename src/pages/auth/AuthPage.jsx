import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "../../context/AppContext";
import { Eye, EyeOff, Shield, Upload, Check, Mail, Sparkles } from "lucide-react";
import { cn } from "../../lib/utils";
import { AVAILABLE_SKILLS } from "../../data/mockData";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";

const EASE = [0.25, 0.46, 0.45, 0.94];

// Animated Pupil Component
const Pupil = ({ size = 12, maxDistance = 5, pupilColor = "black", forceLookX, forceLookY }) => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const pupilRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calculatePupilPosition = () => {
    if (!pupilRef.current) return { x: 0, y: 0 };
    if (forceLookX !== undefined && forceLookY !== undefined) return { x: forceLookX, y: forceLookY };
    
    const pupil = pupilRef.current.getBoundingClientRect();
    const pupilCenterX = pupil.left + pupil.width / 2;
    const pupilCenterY = pupil.top + pupil.height / 2;
    const deltaX = mouseX - pupilCenterX;
    const deltaY = mouseY - pupilCenterY;
    const distance = Math.min(Math.sqrt(deltaX ** 2 + deltaY ** 2), maxDistance);
    const angle = Math.atan2(deltaY, deltaX);
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
  };

  const pb = calculatePupilPosition();

  return (
    <div
      ref={pupilRef}
      className="rounded-full"
      style={{
        width: `${size}px`, height: `${size}px`, backgroundColor: pupilColor,
        transform: `translate(${pb.x}px, ${pb.y}px)`, transition: 'transform 0.1s ease-out',
      }}
    />
  );
};

// Animated EyeBall Component
const EyeBall = ({ size = 48, pupilSize = 16, maxDistance = 10, eyeColor = "white", pupilColor = "black", isBlinking = false, forceLookX, forceLookY }) => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const eyeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const calc = () => {
    if (!eyeRef.current) return { x: 0, y: 0 };
    if (forceLookX !== undefined && forceLookY !== undefined) return { x: forceLookX, y: forceLookY };
    
    const eye = eyeRef.current.getBoundingClientRect();
    const eyeCenterX = eye.left + eye.width / 2;
    const eyeCenterY = eye.top + eye.height / 2;
    const deltaX = mouseX - eyeCenterX;
    const deltaY = mouseY - eyeCenterY;
    const distance = Math.min(Math.sqrt(deltaX ** 2 + deltaY ** 2), maxDistance);
    const angle = Math.atan2(deltaY, deltaX);
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance };
  };

  const pop = calc();

  return (
    <div
      ref={eyeRef}
      className="rounded-full flex items-center justify-center transition-all duration-150"
      style={{ width: `${size}px`, height: isBlinking ? '2px' : `${size}px`, backgroundColor: eyeColor, overflow: 'hidden' }}
    >
      {!isBlinking && (
        <div
          className="rounded-full"
          style={{
            width: `${pupilSize}px`, height: `${pupilSize}px`, backgroundColor: pupilColor,
            transform: `translate(${pop.x}px, ${pop.y}px)`, transition: 'transform 0.1s ease-out'
          }}
        />
      )}
    </div>
  );
};

// Role Toggle Component
function RoleToggle({ role, setRole }) {
  return (
    <div className="flex bg-slate-100 p-1 rounded-lg gap-1 mb-2">
      {["volunteer", "ngo"].map(r => (
        <button key={r} type="button" onClick={() => setRole(r)}
          className={cn(
            "flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200",
             role === r ? "bg-primary text-white shadow-sm" : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
          )}>
          {r === "ngo" ? "NGO Admin" : "Volunteer"}
        </button>
      ))}
    </div>
  );
}

export function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAppContext();

  const [isLogin, setIsLogin] = useState(location.pathname === "/login");
  const [role, setRole] = useState("volunteer");
  const [isPending, setIsPending] = useState(false);
  const [formData, setFormData] = useState({
    name: "", adminName: "", email: "", password: "", address: "", contact: "", skills: [], proofUploaded: false
  });

  // Animation States
  const [showPassword, setShowPassword] = useState(false);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [isPurpleBlinking, setIsPurpleBlinking] = useState(false);
  const [isBlackBlinking, setIsBlackBlinking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isLookingAtEachOther, setIsLookingAtEachOther] = useState(false);
  const [isPurplePeeking, setIsPurplePeeking] = useState(false);
  
  const purpleRef = useRef(null);
  const blackRef = useRef(null);
  const yellowRef = useRef(null);
  const orangeRef = useRef(null);

  useEffect(() => setIsLogin(location.pathname === "/login"), [location.pathname]);

  const toggleMode = (loginMode) => {
    if (loginMode === isLogin) return;
    setIsLogin(loginMode);
    window.history.pushState(null, "", loginMode ? "/login" : "/register");
    setFormData({ name: "", adminName: "", email: "", password: "", address: "", contact: "", skills: [], proofUploaded: false });
  };

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const toggleSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : [...prev.skills, skill]
    }));
  };

  const handleAuth = (e) => {
    e.preventDefault();
    if (isLogin) {
      login(role, { name: formData.name || "User", email: formData.email });
      navigate(role === "volunteer" ? "/volunteer" : "/ngo");
    } else {
      if (role === "ngo") setIsPending(true);
      else {
        login("volunteer", formData);
        navigate("/volunteer");
      }
    }
  };

  // Track Mouse
  useEffect(() => {
    const handleMouseMove = (e) => { setMouseX(e.clientX); setMouseY(e.clientY); };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Blinking 
  useEffect(() => {
    const scheduleBlink = () => {
      const blinkTimeout = setTimeout(() => {
        setIsPurpleBlinking(true);
        setTimeout(() => { setIsPurpleBlinking(false); scheduleBlink(); }, 150);
      }, Math.random() * 4000 + 3000);
      return blinkTimeout;
    };
    const t = scheduleBlink();
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const scheduleBlink = () => {
      const blinkTimeout = setTimeout(() => {
        setIsBlackBlinking(true);
        setTimeout(() => { setIsBlackBlinking(false); scheduleBlink(); }, 150);
      }, Math.random() * 4000 + 3000);
      return blinkTimeout;
    };
    const t = scheduleBlink();
    return () => clearTimeout(t);
  }, []);

  // Interaction Responses
  useEffect(() => {
    if (isTyping) {
      setIsLookingAtEachOther(true);
      const timer = setTimeout(() => setIsLookingAtEachOther(false), 800);
      return () => clearTimeout(timer);
    } else setIsLookingAtEachOther(false);
  }, [isTyping]);

  useEffect(() => {
    const pwdLen = formData.password.length;
    if (pwdLen > 0 && showPassword) {
      const schedulePeek = () => {
        const peekInterval = setTimeout(() => {
          setIsPurplePeeking(true);
          setTimeout(() => setIsPurplePeeking(false), 800);
        }, Math.random() * 3000 + 2000);
        return peekInterval;
      };
      const fp = schedulePeek();
      return () => clearTimeout(fp);
    } else setIsPurplePeeking(false);
  }, [formData.password, showPassword, isPurplePeeking]);

  const calculatePosition = (ref) => {
    if (!ref.current) return { faceX: 0, faceY: 0, bodySkew: 0 };
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 3;
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;
    return {
      faceX: Math.max(-15, Math.min(15, deltaX / 20)),
      faceY: Math.max(-10, Math.min(10, deltaY / 30)),
      bodySkew: Math.max(-6, Math.min(6, -deltaX / 120))
    };
  };

  const pPos = calculatePosition(purpleRef);
  const bPos = calculatePosition(blackRef);
  const yPos = calculatePosition(yellowRef);
  const oPos = calculatePosition(orangeRef);
  const pwdLen = formData.password.length;

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="size-8 text-primary" />
          </div>
          <h1 className="text-3xl font-black text-foreground mb-4">Registration Pending</h1>
          <p className="text-muted-foreground font-medium leading-relaxed mb-8">
            Thank you for registering your organization. Our team is currently verifying your documents. You will be notified once access is granted.
          </p>
          <Button size="lg" className="w-full" onClick={() => { setIsPending(false); toggleMode(true); }}>
            Back to Login
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background font-[Inter,system-ui,sans-serif]">
      
      {/* Left Character Section */}
      <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-primary/90 via-primary to-primary/80 p-12 text-primary-foreground overflow-hidden">
        
        {/* Logo */}
        <Link to="/" className="relative z-20 flex items-center gap-2 text-lg font-semibold hover:opacity-80 transition-opacity w-max">
          <div className="size-8 rounded-lg bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center font-black">R</div>
          <span className="font-black">ResQMate</span>
        </Link>

        {/* Animated Characters Scene */}
        <div className="relative z-20 flex items-end justify-center h-[500px] mt-10">
          <div className="relative" style={{ width: '550px', height: '400px' }}>
            
            {/* Purple Character */}
            <div 
              ref={purpleRef} className="absolute bottom-0 transition-all duration-700 ease-in-out"
              style={{
                left: '70px', width: '180px', backgroundColor: '#6C3FF5', borderRadius: '10px 10px 0 0', zIndex: 1,
                height: (isTyping || (pwdLen > 0 && !showPassword)) ? '440px' : '400px',
                transformOrigin: 'bottom center',
                transform: (pwdLen > 0 && showPassword) ? `skewX(0deg)` 
                         : (isTyping || (pwdLen > 0 && !showPassword)) ? `skewX(${(pPos.bodySkew || 0) - 12}deg) translateX(40px)` 
                         : `skewX(${pPos.bodySkew || 0}deg)`,
              }}
            >
              <div 
                className="absolute flex gap-8 transition-all duration-700 ease-in-out"
                style={{
                  left: (pwdLen > 0 && showPassword) ? `${20}px` : isLookingAtEachOther ? `${55}px` : `${45 + pPos.faceX}px`,
                  top: (pwdLen > 0 && showPassword) ? `${35}px` : isLookingAtEachOther ? `${65}px` : `${40 + pPos.faceY}px`,
                }}
              >
                <EyeBall size={18} pupilSize={7} maxDistance={5} isBlinking={isPurpleBlinking}
                  forceLookX={(pwdLen > 0 && showPassword) ? (isPurplePeeking ? 4 : -4) : isLookingAtEachOther ? 3 : undefined}
                  forceLookY={(pwdLen > 0 && showPassword) ? (isPurplePeeking ? 5 : -4) : isLookingAtEachOther ? 4 : undefined} />
                <EyeBall size={18} pupilSize={7} maxDistance={5} isBlinking={isPurpleBlinking}
                  forceLookX={(pwdLen > 0 && showPassword) ? (isPurplePeeking ? 4 : -4) : isLookingAtEachOther ? 3 : undefined}
                  forceLookY={(pwdLen > 0 && showPassword) ? (isPurplePeeking ? 5 : -4) : isLookingAtEachOther ? 4 : undefined} />
              </div>
            </div>

            {/* Black Character */}
            <div 
              ref={blackRef} className="absolute bottom-0 transition-all duration-700 ease-in-out"
              style={{
                left: '240px', width: '120px', height: '310px', backgroundColor: '#2D2D2D', borderRadius: '8px 8px 0 0', zIndex: 2,
                transformOrigin: 'bottom center',
                transform: (pwdLen > 0 && showPassword) ? `skewX(0deg)`
                         : isLookingAtEachOther ? `skewX(${(bPos.bodySkew || 0) * 1.5 + 10}deg) translateX(20px)`
                         : (isTyping || (pwdLen > 0 && !showPassword)) ? `skewX(${(bPos.bodySkew || 0) * 1.5}deg)` 
                         : `skewX(${bPos.bodySkew || 0}deg)`,
              }}
            >
              <div 
                className="absolute flex gap-6 transition-all duration-700 ease-in-out"
                style={{
                  left: (pwdLen > 0 && showPassword) ? `${10}px` : isLookingAtEachOther ? `${32}px` : `${26 + bPos.faceX}px`,
                  top: (pwdLen > 0 && showPassword) ? `${28}px` : isLookingAtEachOther ? `${12}px` : `${32 + bPos.faceY}px`,
                }}
              >
                <EyeBall size={16} pupilSize={6} maxDistance={4} pupilColor="#2D2D2D" isBlinking={isBlackBlinking}
                  forceLookX={(pwdLen > 0 && showPassword) ? -4 : isLookingAtEachOther ? 0 : undefined}
                  forceLookY={(pwdLen > 0 && showPassword) ? -4 : isLookingAtEachOther ? -4 : undefined} />
                <EyeBall size={16} pupilSize={6} maxDistance={4} pupilColor="#2D2D2D" isBlinking={isBlackBlinking}
                  forceLookX={(pwdLen > 0 && showPassword) ? -4 : isLookingAtEachOther ? 0 : undefined}
                  forceLookY={(pwdLen > 0 && showPassword) ? -4 : isLookingAtEachOther ? -4 : undefined} />
              </div>
            </div>

            {/* Orange Character */}
            <div 
              ref={orangeRef} className="absolute bottom-0 transition-all duration-700 ease-in-out"
              style={{
                left: '0px', width: '240px', height: '200px', backgroundColor: '#FF9B6B', borderRadius: '120px 120px 0 0', zIndex: 3,
                transformOrigin: 'bottom center',
                transform: (pwdLen > 0 && showPassword) ? `skewX(0deg)` : `skewX(${oPos.bodySkew || 0}deg)`,
              }}
            >
              <div 
                className="absolute flex gap-8 transition-all duration-200 ease-out"
                style={{
                  left: (pwdLen > 0 && showPassword) ? `${50}px` : `${82 + (oPos.faceX || 0)}px`,
                  top: (pwdLen > 0 && showPassword) ? `${85}px` : `${90 + (oPos.faceY || 0)}px`,
                }}
              >
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" forceLookX={(pwdLen > 0 && showPassword) ? -5 : undefined} forceLookY={(pwdLen > 0 && showPassword) ? -4 : undefined} />
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" forceLookX={(pwdLen > 0 && showPassword) ? -5 : undefined} forceLookY={(pwdLen > 0 && showPassword) ? -4 : undefined} />
              </div>
            </div>

            {/* Yellow Character */}
            <div 
              ref={yellowRef} className="absolute bottom-0 transition-all duration-700 ease-in-out"
              style={{
                left: '310px', width: '140px', height: '230px', backgroundColor: '#E8D754', borderRadius: '70px 70px 0 0', zIndex: 4,
                transformOrigin: 'bottom center',
                transform: (pwdLen > 0 && showPassword) ? `skewX(0deg)` : `skewX(${yPos.bodySkew || 0}deg)`,
              }}
            >
              <div 
                className="absolute flex gap-6 transition-all duration-200 ease-out"
                style={{
                  left: (pwdLen > 0 && showPassword) ? `${20}px` : `${52 + (yPos.faceX || 0)}px`,
                  top: (pwdLen > 0 && showPassword) ? `${35}px` : `${40 + (yPos.faceY || 0)}px`,
                }}
              >
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" forceLookX={(pwdLen > 0 && showPassword) ? -5 : undefined} forceLookY={(pwdLen > 0 && showPassword) ? -4 : undefined} />
                <Pupil size={12} maxDistance={5} pupilColor="#2D2D2D" forceLookX={(pwdLen > 0 && showPassword) ? -5 : undefined} forceLookY={(pwdLen > 0 && showPassword) ? -4 : undefined} />
              </div>
              <div 
                className="absolute w-20 h-[4px] bg-[#2D2D2D] rounded-full transition-all duration-200 ease-out"
                style={{
                  left: (pwdLen > 0 && showPassword) ? `${10}px` : `${40 + (yPos.faceX || 0)}px`,
                  top: (pwdLen > 0 && showPassword) ? `${88}px` : `${88 + (yPos.faceY || 0)}px`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="relative z-20 flex items-center gap-8 text-sm text-primary-foreground/60 mb-2 font-medium">
          <span className="hover:text-primary-foreground transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-primary-foreground transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-primary-foreground transition-colors cursor-pointer">Contact</span>
        </div>

        {/* Decor */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 size-64 bg-primary-foreground/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 size-96 bg-primary-foreground/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Right Side Application UI */}
      <div className="flex items-center justify-center p-4 sm:p-8 bg-background relative overflow-y-auto">
        <div className="absolute top-8 left-8 lg:hidden z-20">
          <Link to="/" className="flex items-center gap-2 text-primary font-semibold hover:opacity-80 transition-opacity w-max">
            <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center font-black">R</div>
            <span className="font-black">ResQMate</span>
          </Link>
        </div>

        <div className="w-full max-w-[420px] mt-12 lg:mt-0 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "reg"}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="text-center mb-10"
            >
              <h1 className="text-3xl font-bold tracking-tight mb-2">{isLogin ? "Welcome back!" : "Create account"}</h1>
              <p className="text-muted-foreground text-sm font-medium">{isLogin ? "Please enter your details." : "Join the global responder network."}</p>
            </motion.div>
          </AnimatePresence>

          <form onSubmit={handleAuth} className="space-y-5">
            <RoleToggle role={role} setRole={setRole} />

            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="space-y-5 pb-1"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">{role === 'ngo' ? "Organization Name" : "Full Name"}</Label>
                    <Input id="name" name="name" placeholder={role === 'ngo' ? "Registered NGO" : "Certified Volunteer"} required onChange={handleChange} />
                  </div>
                  {role === 'ngo' && (
                    <div className="space-y-2">
                      <Label htmlFor="adminName">Administrator Name</Label>
                      <Input id="adminName" name="adminName" placeholder="Representative Name" required onChange={handleChange} />
                    </div>
                  )}
                  {role === 'volunteer' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div className="space-y-2"><Label htmlFor="address">Address</Label><Input id="address" name="address" placeholder="100 Coordination Way" required onChange={handleChange} /></div>
                         <div className="space-y-2"><Label htmlFor="contact">Contact</Label><Input id="contact" name="contact" placeholder="+1 (555) 000-0000" required onChange={handleChange} /></div>
                      </div>
                      <div className="space-y-2">
                        <Label>Skills</Label>
                        <div className="flex flex-wrap gap-2 pt-1">
                           {AVAILABLE_SKILLS.slice(0, 6).map(skill => (
                             <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                               className={cn(
                                 "px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all",
                                 formData.skills.includes(skill) ? "bg-primary border-primary text-white" : "bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300"
                               )}>
                               {skill}
                             </button>
                           ))}
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email</Label>
              <Input
                id="email" type="email" name="email" placeholder="user@company.com"
                value={formData.email} onChange={handleChange} required autoComplete="off"
                onFocus={() => setIsTyping(true)} onBlur={() => setIsTyping(false)}
                className="h-12 border-border/60 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                {isLogin && <a href="#" className="flex text-sm font-medium text-primary hover:underline">Forgot password?</a>}
              </div>
              <div className="relative">
                <Input
                  id="password" type={showPassword ? "text" : "password"} name="password" placeholder="••••••••"
                  value={formData.password} onChange={handleChange} required autoComplete="off"
                  onFocus={() => setIsTyping(true)} onBlur={() => setIsTyping(false)}
                  className="h-12 pr-10 border-border/60 focus:border-primary"
                />
                <button
                  type="button" tabIndex={-1} onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center space-x-2 pt-1">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="font-normal cursor-pointer text-sm">Remember for 30 days</Label>
              </div>
            )}

            <AnimatePresence>
              {!isLogin && (
                <motion.div 
                  key="proof-upload" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden pt-2"
                >
                  <Button 
                    type="button" variant="outline"
                    className={cn(
                      "w-full h-12 flex items-center justify-center gap-2 rounded-xl border-dashed transition-all font-bold text-sm",
                      formData.proofUploaded ? "bg-green-50 border-green-200 text-green-600 border-solid" : "text-muted-foreground border-2 hover:bg-accent"
                    )}
                    onClick={() => setFormData(p => ({ ...p, proofUploaded: true }))}
                  >
                    {formData.proofUploaded ? <><Check className="size-4" /> Proof Uploaded</> : <><Upload className="size-4" /> Upload {role === 'ngo' ? 'NGO License' : 'Skill Proof (Optional)'}</>}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div layout className="pt-2">
              <Button type="submit" className="w-full h-12 text-base font-medium shadow-md">
                {isLogin ? "Log in" : "Register Account"}
              </Button>
            </motion.div>
          </form>

          {isLogin && (
            <div className="mt-6">
              <Button type="button" variant="outline" className="w-full h-12 font-medium bg-background border-border/60 text-foreground">
                <Mail className="mr-2 size-5" /> Log in with Google
              </Button>
            </div>
          )}

          <div className="text-center text-sm text-muted-foreground mt-8">
            {isLogin ? "Don't have an account?" : "Already a member?"}{" "}
            <button type="button" onClick={() => toggleMode(!isLogin)} className="text-foreground font-medium hover:underline">
              {isLogin ? "Sign Up" : "Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
