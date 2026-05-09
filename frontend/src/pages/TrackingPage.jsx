import { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { trackingApi } from "../services/api";
import { MapPin, Navigation, Clock, Share2, Pause, Play, RotateCcw, Satellite } from "lucide-react";

function getBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(err),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });
}

export default function TrackingPage() {
  const [sending, setSending] = useState(false);
  const [loc, setLoc] = useState(null);
  const [history, setHistory] = useState([]);
  const [isTracking, setIsTracking] = useState(true);
  const [sharedWith, setSharedWith] = useState([]);
  const mapRef = useRef(null);

  const progress = useMemo(() => {
    if (history.length < 2) return 0;
    return Math.min(100, Math.round((history.length / 20) * 100));
  }, [history.length]);

  const elapsedTime = useMemo(() => {
    return history.length * 10; // 10 seconds per update
  }, [history.length]);

  async function updateOnce() {
    setSending(true);
    try {
      const p = await getBrowserLocation();
      setLoc(p);
      setHistory((h) => [...h.slice(-19), p]);
      await trackingApi.update(p);
      toast.success("Location updated");
    } catch (e) {
      toast.error(e?.message || "Failed to get/send location");
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    if (!isTracking) return;
    // auto-update every 10s (demo)
    const t = setInterval(() => {
      updateOnce().catch(() => {});
    }, 10000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTracking]);

  function toggleTracking() {
    setIsTracking(!isTracking);
    toast(isTracking ? "Tracking paused" : "Tracking resumed");
  }

  function resetTracking() {
    setHistory([]);
    setLoc(null);
    setProgress(0);
    toast.success("Tracking reset");
  }

  function shareLocation() {
    if (!loc) {
      toast.error("No location to share");
      return;
    }
    // Simulate sharing
    const contacts = ["Mom", "Dad", "Best Friend"];
    const contact = contacts[Math.floor(Math.random() * contacts.length)];
    setSharedWith(prev => [...prev, { contact, time: new Date().toLocaleTimeString() }]);
    toast.success(`Location shared with ${contact}`);
  }

  return (
    <motion.div 
      className="grid gap-4 lg:grid-cols-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Main Map Section */}
      <div className="lg:col-span-2 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card 
            title="Live Tracking"
            right={
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isTracking ? "bg-emerald-500 animate-pulse" : "bg-yellow-500"}`} />
                <span className="text-xs text-slate-400">{isTracking ? "LIVE" : "PAUSED"}</span>
              </div>
            }
          >
            {/* Visual Tracking Map */}
            <div className="relative h-80 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden border border-slate-700">
              {/* Grid Background */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <defs>
                  <pattern id="trackGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-400"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#trackGrid)" />
              </svg>

              {/* Route Path Visualization */}
              <svg className="absolute inset-0 w-full h-full">
                {/* Trail path */}
                {history.length > 1 && (
                  <motion.path
                    d={`M ${history.map((p, i) => {
                      const x = 10 + (i / (history.length - 1)) * 80;
                      const y = 70 + Math.sin(i * 0.5) * 20;
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}`}
                    fill="none"
                    stroke="url(#trailGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                )}
                <defs>
                  <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>

                {/* Current Position Dot */}
                {loc && (
                  <motion.circle
                    cx={10 + ((history.length - 1) / 19) * 80}
                    cy={70 + Math.sin((history.length - 1) * 0.5) * 20}
                    r="6"
                    fill="#6366f1"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}

                {/* Destination Marker */}
                <g transform="translate(90, 15)">
                  <motion.circle
                    cx="0"
                    cy="0"
                    r="8"
                    fill="#10b981"
                    fillOpacity="0.3"
                    stroke="#10b981"
                    strokeWidth="2"
                    animate={{ scale: [1, 1.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <text x="0" y="20" textAnchor="middle" fill="#10b981" fontSize="8">B</text>
                </g>

                {/* Start Marker */}
                <g transform="translate(10, 85)">
                  <circle cx="0" cy="0" r="5" fill="#3b82f6" />
                  <text x="0" y="15" textAnchor="middle" fill="#3b82f6" fontSize="8">A</text>
                </g>
              </svg>

              {/* Location Points Overlay */}
              <div className="absolute inset-0">
                {history.map((point, idx) => (
                  <motion.div
                    key={idx}
                    className="absolute w-2 h-2 rounded-full bg-indigo-500/50"
                    style={{
                      left: `${10 + (idx / 19) * 80}%`,
                      top: `${70 + Math.sin(idx * 0.5) * 20}%`,
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                  />
                ))}
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-slate-700">
                  {loc ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <MapPin className="w-3 h-3" />
                        Current Position
                      </div>
                      <div className="text-sm font-mono text-slate-200">
                        {loc.lat.toFixed(6)}, {loc.lng.toFixed(6)}
                      </div>
                      <div className="text-xs text-slate-500">
                        Updated {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Satellite className="w-4 h-4 animate-pulse" />
                      <span className="text-sm">Acquiring GPS signal...</span>
                    </div>
                  )}
                </div>

                {/* Progress Badge */}
                <div className="bg-slate-900/90 backdrop-blur rounded-lg px-3 py-2 border border-slate-700">
                  <div className="text-2xl font-bold text-indigo-400">{progress}%</div>
                  <div className="text-xs text-slate-400">Complete</div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={toggleTracking}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isTracking 
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" 
                      : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isTracking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isTracking ? "Pause" : "Resume"}
                </motion.button>
                <motion.button
                  onClick={updateOnce}
                  disabled={sending}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm hover:bg-slate-700 transition-colors border border-slate-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {sending ? (
                    <motion.div
                      className="w-4 h-4 border-2 border-slate-400/30 border-t-slate-400 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    <RotateCcw className="w-4 h-4" />
                  )}
                  Update Now
                </motion.button>
              </div>

              <motion.button
                onClick={shareLocation}
                disabled={!loc}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-500 transition-colors disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Share2 className="w-4 h-4" />
                Share
              </motion.button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <span>Route Progress</span>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3" />
                  <span>{Math.floor(elapsedTime / 60)}m {elapsedTime % 60}s elapsed</span>
                </div>
              </div>
              <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                <motion.div 
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        {/* Location History */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="Location History">
            <div className="space-y-2 max-h-48 overflow-y-auto">
              <AnimatePresence>
                {history.length === 0 ? (
                  <motion.div 
                    className="text-center py-6 text-slate-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Navigation className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">Waiting for GPS updates...</p>
                  </motion.div>
                ) : (
                  history
                    .slice()
                    .reverse()
                    .slice(0, 6)
                    .map((p, idx) => (
                      <motion.div
                        key={history.length - idx}
                        className="flex items-center gap-3 p-3 rounded-lg border border-slate-800 bg-slate-950/40"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-mono text-slate-200 truncate">
                            {p.lat.toFixed(5)}, {p.lng.toFixed(5)}
                          </p>
                          <p className="text-xs text-slate-500">
                            {new Date(Date.now() - idx * 10000).toLocaleTimeString()}
                          </p>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-400">
                          {history.length - idx}
                        </div>
                      </motion.div>
                    ))
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>

        {/* Shared With */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="Shared With">
            <div className="space-y-2">
              {sharedWith.length === 0 ? (
                <p className="text-sm text-slate-400">Not shared yet</p>
              ) : (
                sharedWith.map((share, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center gap-2 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-sm text-emerald-400">{share.contact}</span>
                    <span className="text-xs text-slate-500 ml-auto">{share.time}</span>
                  </motion.div>
                ))
              )}
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Trip Stats">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 rounded-lg bg-slate-800/50">
                <div className="text-2xl font-bold text-indigo-400">{history.length}</div>
                <div className="text-xs text-slate-400">Updates</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-slate-800/50">
                <div className="text-2xl font-bold text-emerald-400">{progress}%</div>
                <div className="text-xs text-slate-400">Progress</div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

