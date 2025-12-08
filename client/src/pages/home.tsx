import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  MapPin, 
  Search, 
  Settings, 
  LogOut, 
  ShoppingCart,
  Zap,
  Leaf,
  Pill,
  Ghost,
  Package
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import mapBg from "@assets/generated_images/dark_cyberpunk_city_map_top_down_view.png";

const CATEGORIES = [
  {
    id: "weed",
    name: "Weed, THC, CBD",
    icon: Leaf,
    items: ["Sativa", "Indica", "Hybrid", "Edibles", "Concentrates"]
  },
  {
    id: "opiates",
    name: "Opiates & Downers",
    icon: Pill,
    items: ["Morphine", "Fentanyl", "Heroin", "Oxycodone"]
  },
  {
    id: "stimulants",
    name: "Stimulants",
    icon: Zap,
    items: ["Meth", "Adderall", "Ritalin", "Cocaine"]
  },
  {
    id: "psychadelics",
    name: "Psychadelics",
    icon: Ghost,
    items: ["Mushrooms", "LSD/Acid", "DMT", "PCP"]
  },
  {
    id: "other",
    name: "Other / Research",
    icon: Package,
    items: ["Spice", "Bath Salts", "Research Chems"]
  }
];

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden font-mono text-primary">
      {/* Background Map */}
      <div className="absolute inset-0 z-0">
        <img 
          src={mapBg} 
          alt="Map" 
          className="w-full h-full object-cover opacity-60 filter contrast-125 brightness-75"
        />
        {/* Map Overlay Grid */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black pointer-events-none" />
      </div>

      {/* Header / Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent">
        <Button 
          variant="outline" 
          size="icon" 
          className="bg-black/50 border-primary/50 text-primary hover:bg-primary/20 backdrop-blur-md"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </Button>
        
        <div className="flex-1 mx-4 max-w-xs">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/50" />
            <Input 
              placeholder="SEARCH LOCATION..." 
              className="bg-black/50 border-primary/30 text-primary pl-8 h-9 text-xs backdrop-blur-md focus:border-primary"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="bg-black/50 border-primary/50 text-primary hover:bg-primary/20 backdrop-blur-md">
            <ShoppingCart className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 z-40 backdrop-blur-sm"
              onClick={() => setIsSidebarOpen(false)}
            />
            
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="absolute top-0 left-0 bottom-0 w-80 bg-sidebar border-r border-primary/20 z-50 flex flex-col shadow-[0_0_50px_rgba(34,197,94,0.2)]"
            >
              <div className="p-4 border-b border-primary/20 flex justify-between items-center bg-sidebar-accent/50">
                <span className="text-xl font-bold tracking-tighter glitch" data-text="CATEGORIES">CATEGORIES</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsSidebarOpen(false)}
                  className="hover:bg-primary/20 text-primary"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <ScrollArea className="flex-1 p-4">
                <Accordion type="single" collapsible className="space-y-2">
                  {CATEGORIES.map((category) => (
                    <AccordionItem 
                      key={category.id} 
                      value={category.id} 
                      className="border border-primary/10 bg-black/20 rounded-lg px-2"
                    >
                      <AccordionTrigger className="hover:text-primary hover:no-underline py-3">
                        <div className="flex items-center gap-3">
                          <category.icon className="w-5 h-5 text-primary/70" />
                          <span className="uppercase text-sm tracking-wide">{category.name}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-3 pt-1">
                        <div className="flex flex-col gap-1 pl-8 border-l border-primary/10 ml-2">
                          {category.items.map((item) => (
                            <Button 
                              key={item} 
                              variant="ghost" 
                              className="justify-start h-8 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10"
                            >
                              - {item}
                            </Button>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </ScrollArea>

              <div className="p-4 border-t border-primary/20 bg-sidebar-accent/30 space-y-2">
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10">
                  <Settings className="w-4 h-4 mr-2" /> SETTINGS
                </Button>
                <Link href="/auth">
                  <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
                    <LogOut className="w-4 h-4 mr-2" /> DISCONNECT
                  </Button>
                </Link>
                
                <div className="mt-4 pt-4 border-t border-primary/10 text-[10px] text-center text-primary/30">
                  ENCRYPTED CONNECTION • V.2.0.4
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Map Markers (Simulated) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 animate-bounce duration-[2000ms]">
          <MapPin className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] fill-primary/20" />
        </div>
        <div className="absolute bottom-1/3 right-1/3 animate-bounce duration-[2500ms]">
          <MapPin className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] fill-primary/20" />
        </div>
      </div>

      {/* Status Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/80 border-t border-primary/20 p-2 backdrop-blur-md">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest px-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary">ONLINE</span>
          </div>
          <div className="text-muted-foreground">
            LAT: 34.0522 • LON: -118.2437
          </div>
        </div>
      </div>
    </div>
  );
}
