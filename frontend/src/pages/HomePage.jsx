import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { routesApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { MapPin, Navigation, Shield, Clock, Route, AlertCircle, ChevronRight, History } from "lucide-react";

const popularLocations = [
  { name: "Downtown Station", type: "transport" },
  { name: "Central Park", type: "recreation" },
  { name: "University Gate", type: "education" },
  { name: "Shopping Mall", type: "shopping" },
  { name: "Hospital", type: "medical" },
  { name: "Police Station", type: "safety" },
];

const recentSearches = [
  { from: "Home", to: "Work", safety: 85 },
  { from: "University", to: "Library", safety: 72 },
];

export default function HomePage() {
  const nav = useNavigate();
  const { token, user } = useAuth();
  const [start, setStart] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeInput, setActiveInput] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  function handleInputFocus(input) {
    setActiveInput(input);
    setSuggestions(popularLocations);
    setShowSuggestions(true);
  }

  function handleInputChange(value, setter) {
    setter(value);
    if (value.length > 0) {
      const filtered = popularLocations.filter(l => 
        l.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions(popularLocations);
    }
  }

  function selectSuggestion(location) {
    if (activeInput === "start") {
      setStart(location.name);
    } else {
      setDestination(location.name);
    }
    setShowSuggestions(false);
    setActiveInput(null);
  }

  function useCurrentLocation() {
    setIsLocating(true);
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      setIsLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setStart(`Current Location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`);
        toast.success("Current location set");
        setIsLocating(false);
      },
      () => {
        toast.error("Could not get location");
        setIsLocating(false);
      }
    );
  }

  async function onFind() {
    if (!start.trim() || !destination.trim()) {
      toast.error("Please enter start and destination.");
      return;
    }
    if (!token) {
      toast("Please login to generate routes.");
      nav("/login");
      return;
    }

    setLoading(true);
    try {
      const data = await routesApi.generate({ start, destination });
      sessionStorage.setItem("saferoute_last_routes", JSON.stringify(data));
      nav("/map");
    } catch (e) {
      toast.error(e?.response?.data?.error || "Failed to generate routes");
    } finally {
      setLoading(false);
    }
  }

  function swapLocations() {
    const temp = start;
    setStart(destination);
    setDestination(temp);
    toast.success("Locations swapped");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left Column - Route Finder */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          className="text-4xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Travel safer.
        </motion.h1>
        <motion.p 
          className="mt-3 text-lg text-slate-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          SafeRoute suggests safe route options, live tracking, and a one-tap SOS alert to notify police.
        </motion.p>

        {/* Route Input Card */}
        <motion.div 
          className="mt-8 bg-slate-900/50 rounded-2xl border border-slate-800 p-6 backdrop-blur"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="grid gap-4">
            {/* Start Input */}
            <div className="relative">
              <label className="flex items-center gap-2 text-sm text-slate-400 mb-1.5">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <span className="text-xs text-blue-400 font-bold">A</span>
                </div>
                Start location
              </label>
              <div className="relative">
                <input
                  value={start}
                  onChange={(e) => handleInputChange(e.target.value, setStart)}
                  onFocus={() => handleInputFocus("start")}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-10 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="Enter start location..."
                />
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <button
                  onClick={useCurrentLocation}
                  disabled={isLocating}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-emerald-400 transition-colors"
                  title="Use current location"
                >
                  {isLocating ? (
                    <motion.div
                      className="w-4 h-4 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    <Navigation className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-1 relative z-10">
              <motion.button
                onClick={swapLocations}
                className="p-2 rounded-full bg-slate-800 border border-slate-700 hover:border-indigo-500/50 hover:bg-slate-700 transition-all"
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
              >
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </motion.button>
            </div>

            {/* Destination Input */}
            <div className="relative">
              <label className="flex items-center gap-2 text-sm text-slate-400 mb-1.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <span className="text-xs text-emerald-400 font-bold">B</span>
                </div>
                Destination
              </label>
              <div className="relative">
                <input
                  value={destination}
                  onChange={(e) => handleInputChange(e.target.value, setDestination)}
                  onFocus={() => handleInputFocus("destination")}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-10 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  placeholder="Enter destination..."
                />
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </div>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-50 left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-xl"
                  style={{ top: activeInput === "start" ? "140px" : "240px" }}
                >
                  <div className="p-2">
                    <p className="text-xs text-slate-500 px-3 py-2">Popular locations</p>
                    {suggestions.map((loc, idx) => (
                      <motion.button
                        key={loc.name}
                        onClick={() => selectSuggestion(loc)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 text-left transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          loc.type === "safety" ? "bg-emerald-500/20" :
                          loc.type === "transport" ? "bg-blue-500/20" :
                          "bg-slate-700"
                        }`}>
                          <MapPin className={`w-4 h-4 ${
                            loc.type === "safety" ? "text-emerald-400" :
                            loc.type === "transport" ? "text-blue-400" :
                            "text-slate-400"
                          }`} />
                        </div>
                        <div>
                          <p className="text-sm text-slate-200">{loc.name}</p>
                          <p className="text-xs text-slate-500 capitalize">{loc.type}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 ml-auto" />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Find Button */}
            <motion.button
              onClick={onFind}
              disabled={loading}
              className="mt-4 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 font-semibold text-white hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Finding safe routes...
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  Find Safe Routes
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {/* Recent Searches */}
        <motion.div
          className="mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-slate-500 flex items-center gap-2 mb-3">
            <History className="w-4 h-4" />
            Recent searches
          </p>
          <div className="flex gap-2 flex-wrap">
            {recentSearches.map((search, idx) => (
              <motion.button
                key={idx}
                onClick={() => {
                  setStart(search.from);
                  setDestination(search.to);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors text-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-slate-300">{search.from}</span>
                <ChevronRight className="w-3 h-3 text-slate-500" />
                <span className="text-slate-300">{search.to}</span>
                <span className={`px-1.5 py-0.5 rounded text-xs ${
                  search.safety >= 70 ? "bg-emerald-500/20 text-emerald-400" :
                  search.safety >= 40 ? "bg-yellow-500/20 text-yellow-400" :
                  "bg-rose-500/20 text-rose-400"
                }`}>
                  {search.safety}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Right Column - Features */}
      <div className="grid gap-4">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="What you can do">
            <div className="space-y-4">
              <motion.div 
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50"
                whileHover={{ x: 5, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <Route className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-200">Smart Route Planning</h3>
                  <p className="text-sm text-slate-400">Compare Shortest, Fastest, and Safest routes with real-time safety scores.</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50"
                whileHover={{ x: 5, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-200">Live Tracking</h3>
                  <p className="text-sm text-slate-400">Track your location in real-time and share your journey with trusted contacts.</p>
                </div>
              </motion.div>

              <motion.div 
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/50"
                whileHover={{ x: 5, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-rose-400" />
                </div>
                <div>
                  <h3 className="font-medium text-slate-200">Emergency SOS</h3>
                  <p className="text-sm text-slate-400">One-tap SOS alert to immediately notify police with your exact location.</p>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="Safety Score System">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-slate-400 mb-3">Our algorithm analyzes multiple factors:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-slate-300">Safe (70-100)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="text-slate-300">Moderate (40-69)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="text-slate-300">Risky (0-39)</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-indigo-400">AI</p>
                <p className="text-xs text-slate-500">Powered</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

