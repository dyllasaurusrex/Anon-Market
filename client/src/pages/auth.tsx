import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Shield, Lock, Key, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Auth() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/home");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-mono relative">
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at center, var(--color-primary) 0%, transparent 70%)`,
        }}
      />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-card/90 border-primary/30 backdrop-blur-sm shadow-[0_0_30px_rgba(34,197,94,0.1)]">
          <CardHeader className="text-center space-y-2 border-b border-primary/10 pb-6">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2 border border-primary/30">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <CardTitle className="text-2xl tracking-widest text-primary glitch" data-text={isLogin ? "AUTHENTICATE" : "INITIATE"}>
              {isLogin ? "AUTHENTICATE" : "INITIATE"}
            </CardTitle>
            <CardDescription className="text-xs uppercase tracking-widest">
              {isLogin ? "Enter credentials to access network" : "Create new secure identity"}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="codename" className="text-xs uppercase text-primary/70 flex items-center gap-2">
                  <Terminal className="w-3 h-3" /> Codename
                </Label>
                <Input 
                  id="codename" 
                  placeholder="ENTER ALIAS..." 
                  className="bg-black/50 border-primary/20 text-primary focus:border-primary focus:ring-primary/50 placeholder:text-primary/20 font-mono"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="passphrase" className="text-xs uppercase text-primary/70 flex items-center gap-2">
                  <Key className="w-3 h-3" /> Passphrase
                </Label>
                <Input 
                  id="passphrase" 
                  type="password" 
                  placeholder="••••••••••••" 
                  className="bg-black/50 border-primary/20 text-primary focus:border-primary focus:ring-primary/50 placeholder:text-primary/20 font-mono"
                  required
                />
              </div>

              {!isLogin && (
                 <div className="space-y-2">
                 <Label htmlFor="confirm" className="text-xs uppercase text-primary/70 flex items-center gap-2">
                   <Lock className="w-3 h-3" /> Confirm Passphrase
                 </Label>
                 <Input 
                   id="confirm" 
                   type="password" 
                   placeholder="••••••••••••" 
                   className="bg-black/50 border-primary/20 text-primary focus:border-primary focus:ring-primary/50 placeholder:text-primary/20 font-mono"
                   required
                 />
               </div>
              )}

              <Button 
                type="submit" 
                className="w-full bg-primary text-black hover:bg-primary/90 font-bold tracking-widest uppercase mt-4"
                disabled={isLoading}
              >
                {isLoading ? "PROCESSING..." : (isLogin ? "ACCESS TERMINAL" : "ESTABLISH IDENTITY")}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-primary/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">OR</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full border-primary/20 text-primary hover:bg-primary/10 hover:text-primary"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "CREATE NEW IDENTITY" : "RETURN TO LOGIN"}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
