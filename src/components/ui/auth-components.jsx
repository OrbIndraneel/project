import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "../../lib/utils";

export function AuthCard({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
         "w-full max-w-md bg-white/60 backdrop-blur-3xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[2.5rem] p-8 sm:p-10 relative z-10", 
         className
      )}
    >
      {children}
    </motion.div>
  );
}

export function InputField({ label, type = "text", className, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="text-sm font-bold text-foreground px-1">{label}</label>
      <div className="relative">
        <input
          type={isPassword && show ? "text" : type}
          className="w-full bg-white/50 backdrop-blur-md border border-white/60 rounded-full px-5 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all text-sm font-medium shadow-sm hover:bg-white/70"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-secondary transition-colors"
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
    </div>
  );
}
