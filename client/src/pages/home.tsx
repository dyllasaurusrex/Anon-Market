import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { MapContainer, TileLayer, ZoomControl, useMapEvents } from "react-leaflet";
import { 
  Menu, 
  X, 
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
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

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

// Component to track map events for UI updates
function MapEvents({ onMove }: { onMove: (lat: number, lng: number) => void }) {
  const map = useMapEvents({
    moveend: () => {
      const center = map.getCenter();
      onMove(center.lat, center.lng);
    },
  });
  return null;
}

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [coords, setCoords] = useState({ lat: 39.8283, lng: -98.5795 }); // USA Center

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden font-mono text-primary">
      {/* Map Container */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={[39.8283, -98.5795]} 
          zoom={4} 
          scrollWheelZoom={true} 
          zoomControl={false} // We'll add custom positioned zoom control if needed or use default
          className="h-full w-full outline-none"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <MapEvents onMove={(lat, lng) => setCoords({ lat, lng })} />
          <ZoomControl position="bottomright" />
        </MapContainer>
        
        {/* Vignette Overlay for atmosphere */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40 pointer-events-none z-[400]" />
        
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10 z-[400]"
          style={{
            backgroundImage: `linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Header / Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-[1000] p-4 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <Button 
            variant="outline" 
            size="icon" 
            className="bg-black/50 border-primary/50 text-primary hover:bg-primary/20 backdrop-blur-md"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex-1 mx-4 max-w-xs pointer-events-auto">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/50" />
            <Input 
              placeholder="SEARCH LOCATION..." 
              className="bg-black/50 border-primary/30 text-primary pl-8 h-9 text-xs backdrop-blur-md focus:border-primary"
            />
          </div>
        </div>

        <div className="flex gap-2 pointer-events-auto">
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
              className="absolute inset-0 bg-black/80 z-[2000] backdrop-blur-sm"
              onClick={() => setIsSidebarOpen(false)}
            />
            
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="absolute top-0 left-0 bottom-0 w-80 bg-sidebar border-r border-primary/20 z-[2001] flex flex-col shadow-[0_0_50px_rgba(34,197,94,0.2)]"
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

      {/* Status Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-[1000] bg-black/80 border-t border-primary/20 p-2 backdrop-blur-md pointer-events-none">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest px-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary">ONLINE</span>
          </div>
          <div className="text-muted-foreground font-mono">
            LAT: {coords.lat.toFixed(4)} • LON: {coords.lng.toFixed(4)}
          </div>
        </div>
      </div>
    </div>
  );
}
