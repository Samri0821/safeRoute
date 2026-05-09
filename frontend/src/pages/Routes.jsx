import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  MapPin, Navigation, Shield, Clock, ArrowRight, 
  AlertTriangle, CheckCircle2, TrendingUp, Footprints, Zap
} from "lucide-react";

export default function Routes() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [hoveredRoute, setHoveredRoute] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("saferoute_last_routes");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setData(parsed);
      // Auto-select safest route
      const safest = parsed.routes?.reduce((prev, curr) => 
        (curr.safety_score > prev.safety_score) ? curr : prev
      );
      setSelectedRoute(safest);
    } catch {
      // ignore
    }
  }, []);

  const routes = useMemo(() => data?.routes || [], [data]);

  const getSafetyColor = (score) => {
    if (score >= 70) return "text-green-400 border-green-500/50 bg-green-500/10";
    if (score >= 40) return "text-yellow-400 border-yellow-500/50 bg-yellow-500/10";
    return "text-red-400 border-red-500/50 bg-red-500/10";
  };

  const getSafetyLabel = (score) => {
    if (score >= 70) return "Safe";
    if (score >= 40) return "Moderate";
    return "Risky";
  };

  const handleStartNavigation = () => {
    if (!selectedRoute) {
      toast.error("Please select a route first");
      return;
    }
    sessionStorage.setItem("saferoute_selected_route", JSON.stringify(selectedRoute));
    toast.success(`Starting navigation: ${selectedRoute.type} route`);
    navigate("/tracking");
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            className="text-center py-20 bg-slate-800/50 rounded-2xl border border-slate-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <MapPin className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Routes Found</h2>
            <p className="text-slate-400 mb-6">Start by searching for a route from the home page</p>
            <motion.button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Plan a Route
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-slate-950 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-white mb-2">Choose Your Route</h1>
          <p className="text-slate-400">
            From: <span className="text-indigo-400">{data.start}</span> → To:{" "}
            <span className="text-violet-400">{data.destination}</span>
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Route Cards */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {routes.map((route, idx) => {
                const isSelected = selectedRoute?.type === route.type;
                const isHovered = hoveredRoute?.type === route.type;
                const safetyColor = getSafetyColor(route.safety_score);
                const safetyLabel = getSafetyLabel(route.safety_score);

                return (
                  <motion.div
                    key={route.type}
                    className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                      isSelected 
                        ? "bg-indigo-500/10 border-indigo-500" 
                        : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedRoute(route)}
                    onMouseEnter={() => setHoveredRoute(route)}
                    onMouseLeave={() => setHoveredRoute(null)}
                    whileHover={{ scale: 1.01 }}
                  >
                    {isSelected && (
                      <motion.div
                        className="absolute top-4 right-4"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <CheckCircle2 className="w-6 h-6 text-indigo-400" />
                      </motion.div>
                    )}

                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl ${safetyColor} flex items-center justify-center`}>
                        {route.type === "Safest" ? <Shield className="w-7 h-7" /> : 
                         route.type === "Fastest" ? <Zap className="w-7 h-7" /> : 
                         <Footprints className="w-7 h-7" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-xl font-bold text-white">{route.type}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${safetyColor}`}>
                            {safetyLabel} ({route.safety_score}/100)
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-6 text-slate-400 mt-2">
                          <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {route.etaMin} min
                          </span>
                          <span className="flex items-center gap-2">
                            <Navigation className="w-4 h-4" />
                            {route.distanceKm.toFixed(1)} km
                          </span>
                        </div>

                        {/* Safety Progress Bar */}
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Safety Score</span>
                            <span>{route.safety_score}%</span>
                          </div>
                          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full rounded-full ${
                                route.safety_score >= 70 ? "bg-green-500" :
                                route.safety_score >= 40 ? "bg-yellow-500" : "bg-red-500"
                              }`}
                              initial={{ width: 0 }}
                              animate={{ width: `${route.safety_score}%` }}
                              transition={{ duration: 0.8, delay: idx * 0.1 }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Selected Route Info */}
            {selectedRoute && (
              <motion.div 
                className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4">Route Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Type</span>
                    <span className="text-white font-medium">{selectedRoute.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Distance</span>
                    <span className="text-white">{selectedRoute.distanceKm.toFixed(1)} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Est. Time</span>
                    <span className="text-white">{selectedRoute.etaMin} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Safety</span>
                    <span className={getSafetyColor(selectedRoute.safety_score).split(" ")[0]}>
                      {getSafetyLabel(selectedRoute.safety_score)}
                    </span>
                  </div>
                </div>

                <motion.button
                  onClick={handleStartNavigation}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Start Navigation</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            )}

            {/* Safety Tips */}
            <motion.div 
              className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <h3 className="text-lg font-semibold text-white">Safety Tips</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  Stay alert and aware of your surroundings
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  Share your live location with trusted contacts
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  Keep emergency numbers ready
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  Use well-lit, populated routes when possible
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
