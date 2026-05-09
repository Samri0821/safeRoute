import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import InteractiveMap from "../components/InteractiveMap";
import SafetyScoreMeter from "../components/SafetyScoreMeter";
import { useNavigate } from "react-router-dom";
import { Clock, Navigation, Shield, ChevronRight, AlertTriangle, CheckCircle2 } from "lucide-react";

function badgeClasses(color) {
  if (color === "green") return "bg-emerald-500/15 text-emerald-200 border-emerald-500/30";
  if (color === "yellow") return "bg-yellow-500/15 text-yellow-200 border-yellow-500/30";
  return "bg-rose-500/15 text-rose-200 border-rose-500/30";
}

export default function MapPage() {
  const nav = useNavigate();
  const [data, setData] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [hoveredRoute, setHoveredRoute] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("saferoute_last_routes");
    if (!raw) return;
    try {
      setData(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const routes = useMemo(() => data?.routes || [], [data]);

  useEffect(() => {
    if (routes.length > 0 && !selectedRoute) {
      // Auto-select safest route by default
      const safest = routes.find(r => r.type === "Safest") || routes[0];
      setSelectedRoute(safest.type);
    }
  }, [routes, selectedRoute]);

  if (!data) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card title="Map">
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
              <Navigation className="w-8 h-8 text-slate-500" />
            </div>
            <p className="text-slate-300 mb-4">No routes generated yet.</p>
            <motion.button
              onClick={() => nav("/")}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Go to Route Finder
            </motion.button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="grid gap-4 lg:grid-cols-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Map Section */}
      <div className="lg:col-span-2 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card
            title="Interactive Route Map"
            right={
              <div className="flex items-center gap-2">
                <SafetyScoreMeter score={data.safety_score} size={60} />
              </div>
            }
          >
            <InteractiveMap 
              routes={routes}
              selectedRoute={selectedRoute}
              onSelectRoute={setSelectedRoute}
              start={data.start}
              destination={data.destination}
            />
            
            {/* Route Summary */}
            <motion.div 
              className="mt-4 flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center mb-1">
                    <span className="text-blue-400 font-bold text-sm">A</span>
                  </div>
                  <p className="text-xs text-slate-400">{data.start}</p>
                </div>
                <div className="flex-1 w-24 h-0.5 bg-gradient-to-r from-blue-500/50 to-emerald-500/50 relative">
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-indigo-400"
                    animate={{ left: ["0%", "100%", "0%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center mb-1">
                    <span className="text-emerald-400 font-bold text-sm">B</span>
                  </div>
                  <p className="text-xs text-slate-400">{data.destination}</p>
                </div>
              </div>
              <motion.button
                onClick={() => nav("/tracking")}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-500 transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Navigation
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </Card>
        </motion.div>
      </div>

      {/* Route Options Sidebar */}
      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="Route Options">
            <div className="grid gap-3">
              {routes.map((r, idx) => (
                <motion.div
                  key={r.type}
                  className={`relative rounded-xl border p-4 cursor-pointer transition-all ${
                    selectedRoute === r.type
                      ? "border-indigo-500/50 bg-indigo-500/10"
                      : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                  }`}
                  onClick={() => setSelectedRoute(r.type)}
                  onMouseEnter={() => setHoveredRoute(r.type)}
                  onMouseLeave={() => setHoveredRoute(null)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Selected Indicator */}
                  {selectedRoute === r.type && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r"
                      layoutId="selectedIndicator"
                    />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          r.type === "Shortest" ? "bg-blue-500/20" :
                          r.type === "Fastest" ? "bg-violet-500/20" :
                          "bg-emerald-500/20"
                        }`}>
                          {r.type === "Shortest" ? <Navigation className="w-4 h-4 text-blue-400" /> :
                           r.type === "Fastest" ? <Clock className="w-4 h-4 text-violet-400" /> :
                           <Shield className="w-4 h-4 text-emerald-400" />}
                        </div>
                        <span className="font-semibold text-slate-200">{r.type}</span>
                      </div>
                      <div className="mt-2 text-sm text-slate-400 space-y-1">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3" />
                          {r.etaMin} minutes
                        </div>
                        <div className="flex items-center gap-2">
                          <Navigation className="w-3 h-3" />
                          {r.distanceKm.toFixed(1)} km
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${badgeClasses(r.safety?.color)}`}>
                        {r.safety?.label === "Safe" ? <CheckCircle2 className="w-3 h-3" /> :
                         r.safety?.label === "Risky" ? <AlertTriangle className="w-3 h-3" /> :
                         <Shield className="w-3 h-3" />}
                        {r.safety_score}
                      </span>
                    </div>
                  </div>

                  {/* Route Description */}
                  <p className="mt-3 text-xs text-slate-500">
                    {r.type === "Shortest" && "Most direct path with minimal distance"}
                    {r.type === "Fastest" && "Optimized for minimal travel time"}
                    {r.type === "Safest" && "Prioritizes well-lit, populated areas"}
                  </p>

                  {/* Safety Factors */}
                  <div className="mt-3 flex gap-1">
                    <div className="flex-1 h-1 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          r.safety_score >= 70 ? "bg-emerald-500" :
                          r.safety_score >= 40 ? "bg-yellow-500" :
                          "bg-rose-500"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${r.safety_score}%` }}
                        transition={{ duration: 0.8, delay: 0.2 * idx }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Safety Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Safety Analysis">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Crime Rate</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-emerald-500 rounded-full" />
                  </div>
                  <span className="text-emerald-400 text-xs">Low</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Lighting</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-4/5 h-full bg-emerald-500 rounded-full" />
                  </div>
                  <span className="text-emerald-400 text-xs">Good</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Population</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-yellow-500 rounded-full" />
                  </div>
                  <span className="text-yellow-400 text-xs">Moderate</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

