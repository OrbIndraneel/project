import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { cn } from "../../lib/utils";

export function EmptyState({ icon: Icon = FolderOpen, title = "Nothing to see here", description = "No items available at the moment.", action, className }) {
  return (
    <motion.div 
       initial={{ opacity: 0, scale: 0.95 }}
       animate={{ opacity: 1, scale: 1 }}
       className={cn("flex flex-col items-center justify-center p-12 text-center text-muted-foreground w-full rounded-xl border border-dashed bg-muted/30", className)}
    >
       <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon className="h-8 w-8 text-muted-foreground/50" />
       </div>
       <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
       <p className="max-w-sm text-sm opacity-80 mb-6">{description}</p>
       {action && <div>{action}</div>}
    </motion.div>
  );
}
