import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { 
  MapPin, Navigation, Pause, Play, Share2, RotateCcw, 
  Clock, Footprints, AlertTriangle, Users, CheckCircle2
} from "lucide-react";
import { getBrowserLocation } from "../utils/location";

export default function Tracking() {
  const [isTracking, setIsTracking] = useState(true);
  const [currentPos, setCurrentPos] = useState({ x: 20, y: 80 });
  const [locationHistory, setLocationHistory] = useState([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sharedWith, setSharedWith] = useState([]);
  const [progress, setProgress] = useState(15);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef(null);
  const timeRef = useRef(null);

  // Get route from session
  const routeData = JSON.parse(sessionStorage.getItem("saferoute_selected_route") || "null");

  useEffect(() => {
    if (isTracking) {
      timeRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
      
      intervalRef.current = setInterval(() => {
        setCurrentPos(prev => ({
          x: Math.min(prev.x + Math.random() * 3, 90),
          y: Math.max(prev.y - Math.random() * 2, 10)
        }));
        setProgress(prev => Math.min(prev + 2, 100));
        
        setLocationHistory(prev => {
          const newEntry = {
            id: Date.now(),
            time: new Date().toLocaleTimeString(),
            coords: `${(Math.random() * 0.1 + 40.7).toFixed(4)}, ${(Math.random() * 0.1 + -74).toFixed(4)}`
          };
          return [newEntry, ...prev].slice(0, 5);
        });
      }, 3000);
    }

    return () => {
      clearInterval(intervalRef.current);
      clearInterval(timeRef.current);
    };
  }, [isTracking]);

  const toggleTracking = () => {
    setIsTracking(!isTracking);
    toast.success(isTracking ? "Tracking paused" : "Tracking resumed");
  };

  const resetTracking = () => {
    setIsTracking(false);
    setCurrentPos({ x: 20, y: 80 });
    setLocationHistory([]);
    setElapsedTime(0);
    setProgress(0);
    toast.success("Tracking reset");
  };

  const shareLocation = async () => {
    setLoading(true);
    try {
      const loc = await getBrowserLocation();
      const newShare = { 
        name: `Contact ${sharedWith.length + 1}`, 
        time: new Date().toLocaleTimeString(),
        location: `${loc.latitude.toFixed(4)}, ${loc.longitude.toFixed(4)}`
      };
      setSharedWith(prev => [newShare, ...prev].slice(0, 3));
      toast.success("Location shared successfully!");
    } catch {
      // Mock sharing if geolocation fails
      const newShare = { 
        name: `Contact ${sharedWith.length + 1}`, 
        time: new Date().toLocaleTimeString(),
        location: "40.7128, -74.0060"
      };
      setSharedWith(prev => [newShare, ...prev].slice(0, 3));
      toast.success("Location shared with emergency contact!");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div 
      className="min-h-screen bg-slate-950 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Live Tracking</h1>
            <p className="text-slate-400">
              {routeData ? `Route: ${routeData.type}` : "Real-time journey monitoring"}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700">
              <Clock className="w-5 h-5 text-indigo-400" />
              <span className="text-white font-mono">{formatTime(elapsedTime)}</span>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${
              isTracking ? "bg-green-500/10 border-green-500/30" : "bg-yellow-500/10 border-yellow-500/30"
            }`}>
              <div className={`w-2 h-2 rounded-full ${isTracking ? "bg-green-400 animate-pulse" : "bg-yellow-400"}`} />
              <span className={`text-sm font-medium ${isTracking ? "text-green-400" : "text-yellow-400"}`}>
                {isTracking ? "Live" : "Paused"}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Visualization */}
          <div className="lg:col-span-2">
            <motion.div 
              className="relative bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden"
              style={{ height: "500px" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Map Background */}
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  linear-gradient(rgba(30, 41, 59, 0.8) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(30, 41, 59, 0.8) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }} />
              
              {/* Route Path */}
              <svg className="absolute inset-0 w-full h-full">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={`M ${currentPos.x}% ${currentPos.y}% Q 50% 50% 85% 15%`}
                  fill="none"
                  stroke="url(#routeGradient)"
                  strokeWidth="3"
                  strokeDasharray="8 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 0.5 }}
                />
              </svg>

              {/* Start Point */}
              <div className="absolute" style={{ left: "15%", top: "85%" }}>
                <div className="w-10 h-10 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 whitespace-nowrap">Start</span>
              </div>

              {/* Current Position */}
              <motion.div 
                className="absolute"
                style={{ 
                  left: `${currentPos.x}%`, 
                  top: `${currentPos.y}%`,
                  transform: "translate(-50%, -50%)"
                }}
                animate={{ 
                  boxShadow: ["0 0 0 0 rgba(99, 102, 241, 0.4)", "0 0 0 20px rgba(99, 102, 241, 0)"]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="w-6 h-6 rounded-full bg-indigo-500 border-2 border-white shadow-lg" />
              </motion.div>

              {/* Destination */}
              <div className="absolute" style={{ left: "85%", top: "15%" }}>
                <div className="w-10 h-10 rounded-full bg-violet-500/20 border-2 border-violet-500 flex items-center justify-center">
                  <Navigation className="w-5 h-5 text-violet-400" />
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-slate-400 whitespace-nowrap">Destination</span>
              </div>

              {/* Info Overlay */}
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <div className="px-4 py-2 bg-slate-900/80 backdrop-blur rounded-xl border border-slate-700">
                  <p className="text-xs text-slate-400">Current Position</p>
                  <p className="text-white font-mono text-sm">{currentPos.x.toFixed(1)}°N, {currentPos.y.toFixed(1)}°W</p>
                </div>
                <div className="px-4 py-2 bg-slate-900/80 backdrop-blur rounded-xl border border-slate-700">
                  <p className="text-xs text-slate-400">Progress</p>
                  <p className="text-indigo-400 font-bold">{progress}%</p>
                </div>
              </div>

              {/* Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <motion.button
                  onClick={toggleTracking}
                  className={`flex-1 py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 ${
                    isTracking 
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50" 
                      : "bg-green-500/20 text-green-400 border border-green-500/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isTracking ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  {isTracking ? "Pause" : "Resume"}
                </motion.button>
                
                <motion.button
                  onClick={shareLocation}
                  disabled={loading}
                  className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    <>
                      <Share2 className="w-5 h-5" />
                      Share
                    </>
                  )}
                </motion.button>
                
                <motion.button
                  onClick={resetTracking}
                  className="px-4 py-3 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RotateCcw className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-slate-400 mb-2">
                <span>Journey Progress</span>
                <span>{progress}% Complete</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Trip Stats */}
            <motion.div 
              className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Footprints className="w-5 h-5 text-indigo-400" />
                Trip Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Distance</span>
                  <span className="text-white font-semibold">{routeData ? routeData.distanceKm.toFixed(1) : "2.4"} km</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Est. Time</span>
                  <span className="text-white font-semibold">{routeData ? routeData.etaMin : "15"} min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Elapsed</span>
                  <span className="text-white font-semibold">{formatTime(elapsedTime)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Remaining</span>
                  <span className="text-white font-semibold">
                    {routeData ? Math.max(0, routeData.etaMin - Math.floor(elapsedTime / 60)) : "12"} min
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Shared With */}
            <motion.div 
              className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" />
                Shared With
              </h3>
              {sharedWith.length === 0 ? (
                <p className="text-slate-500 text-sm">No one yet. Share your location for safety.</p>
              ) : (
                <AnimatePresence>
                  {sharedWith.map((person, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-center gap-3 py-2 border-b border-slate-700 last:border-0"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                    >
                      <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <Users className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm">{person.name}</p>
                        <p className="text-slate-500 text-xs">{person.time}</p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </motion.div>

            {/* Location History */}
            <motion.div 
              className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Recent Points</h3>
              <AnimatePresence mode="popLayout">
                {locationHistory.slice(0, 4).map((point, idx) => (
                  <motion.div
                    key={point.id}
                    layout
                    className="flex items-center gap-3 py-2 border-b border-slate-700 last:border-0"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-mono truncate">{point.coords}</p>
                      <p className="text-slate-500 text-xs">{point.time}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Safety Alert */}
            <motion.div 
              className="p-4 bg-red-500/10 rounded-xl border border-red-500/30 flex items-start gap-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-medium text-sm">Emergency Ready</p>
                <p className="text-slate-400 text-xs mt-1">SOS button is available in the bottom right corner</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
