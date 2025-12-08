import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import logo from "@assets/generated_images/glitchy_anonymous_security_logo.png";

export default function Loading() {
  const [, setLocation] = useLocation();
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("INITIALIZING...");

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1; // 10 seconds total roughly (100 ticks * 100ms)
      });
    }, 100);

    const statusTimer = setInterval(() => {
      const statuses = [
        "ENCRYPTING TRAFFIC...",
        "ROUTING THROUGH NODES...",
        "OBSFUCATING IP...",
        "ESTABLISHING HANDSHAKE...",
        "VERIFYING SIGNATURES...",
        "CONNECTION SECURE."
      ];
      setStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 1500);

    const redirectTimer = setTimeout(() => {
      setLocation("/auth");
    }, 10000);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
      clearTimeout(redirectTimer);
    };
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 font-mono text-primary relative overflow-hidden">
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full"
      >
        <div className="relative w-32 h-32 md:w-48 md:h-48">
          <img 
            src={logo} 
            alt="Logo" 
            className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]"
          />
          <div className="absolute inset-0 bg-primary/20 animate-pulse mix-blend-overlay rounded-full" />
        </div>

        <h1 
          className="text-2xl md:text-4xl font-bold tracking-tighter text-center glitch" 
          data-text="GHOST MARKET"
        >
          GHOST MARKET
        </h1>

        <div className="w-full space-y-2">
          <div className="flex justify-between text-xs uppercase tracking-widest opacity-70">
            <span>{status}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full bg-muted border border-border overflow-hidden">
            <motion.div 
              className="h-full bg-primary box-shadow-glow"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>

        <div className="text-[10px] text-muted-foreground text-center max-w-xs leading-relaxed">
          WARNING: UNAUTHORIZED ACCESS IS PROHIBITED. ALL CONNECTIONS ARE LOGGED AND MONITORED FOR SECURITY PURPOSES UNLESS ENCRYPTED.
        </div>
      </motion.div>
    </div>
  );
}
