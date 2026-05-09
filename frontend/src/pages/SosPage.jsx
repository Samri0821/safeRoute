import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { sosApi } from "../services/api";
import { AlertTriangle, MapPin, Clock, Phone, Shield, Siren } from "lucide-react";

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

export default function SosPage() {
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [location, setLocation] = useState(null);
  const [pulseIntensity, setPulseIntensity] = useState(1);

  // Haptic feedback simulation - visual pulse effect
  useEffect(() => {
    if (showConfirm) {
      const interval = setInterval(() => {
        setPulseIntensity(prev => prev === 1 ? 1.5 : 1);
      }, 500);
      return () => clearInterval(interval);
    }
  }, [showConfirm]);

  async function startSos() {
    try {
      const loc = await getBrowserLocation();
      setLocation(loc);
      setShowConfirm(true);
      setCountdown(3);
      
      // Countdown
      let count = 3;
      const timer = setInterval(() => {
        count--;
        setCountdown(count);
        if (count <= 0) {
          clearInterval(timer);
          triggerSos(loc);
        }
      }, 1000);
    } catch (e) {
      toast.error("Could not get your location. Please enable GPS.");
    }
  }

  function cancelSos() {
    setShowConfirm(false);
    setCountdown(0);
    setLocation(null);
    toast("SOS cancelled");
  }

  async function triggerSos(loc) {
    setLoading(true);
    setShowConfirm(false);
    try {
      const res = await sosApi.trigger({ location: loc });
      toast.success("SOS triggered! Police have been notified.");
      if (res?.notified_contacts?.length) {
        toast.success(`Notified ${res.notified_contacts.length} emergency contacts`);
      }
    } catch (e) {
      toast.error(e?.response?.data?.error || e?.message || "Failed to trigger SOS");
    } finally {
      setLoading(false);
      setCountdown(0);
    }
  }

  return (
    <motion.div 
      className="grid gap-4 lg:grid-cols-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="lg:col-span-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card 
            title="Emergency SOS Alert"
            right={
              <div className="flex items-center gap-2 text-rose-400">
                <Siren className="w-5 h-5 animate-pulse" />
                <span className="text-sm font-medium">Emergency Service</span>
              </div>
            }
          >
            <div className="rounded-xl border border-rose-500/30 bg-gradient-to-br from-rose-500/10 to-orange-500/10 p-6">
              <AnimatePresence mode="wait">
                {showConfirm ? (
                  <motion.div
                    key="confirm"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center"
                  >
                    <motion.div
                      className="w-24 h-24 mx-auto mb-4 rounded-full bg-rose-500/20 flex items-center justify-center border-4 border-rose-500"
                      animate={{ 
                        scale: pulseIntensity,
                        borderColor: countdown > 0 ? "#f43f5e" : "#10b981"
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-4xl font-bold text-rose-400">
                        {countdown > 0 ? countdown : "SENT"}
                      </span>
                    </motion.div>
                    <p className="text-lg text-slate-200 mb-2">
                      {countdown > 0 ? "SOS will be sent in..." : "Alert sent successfully!"}
                    </p>
                    {countdown > 0 && (
                      <motion.button
                        onClick={cancelSos}
                        className="px-6 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Cancel SOS
                      </motion.button>
                    )}
                  </motion.div>
                ) : loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 border-4 border-rose-500/30 border-t-rose-500 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <p className="text-slate-200">Sending emergency alert...</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-6 h-6 text-rose-400" />
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium mb-1">
                          Emergency Alert System
                        </p>
                        <p className="text-sm text-slate-400">
                          Tap the SOS button below to immediately notify police and your emergency contacts with your current location. Use only in emergencies.
                        </p>
                      </div>
                    </div>

                    {/* Location Preview */}
                    {location && (
                      <motion.div 
                        className="mb-6 p-3 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center gap-3"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <MapPin className="w-5 h-5 text-indigo-400" />
                        <div className="flex-1">
                          <p className="text-xs text-slate-400">Your Location</p>
                          <p className="text-sm font-mono text-slate-200">
                            {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Main SOS Button */}
                    <motion.button
                      onClick={startSos}
                      disabled={loading}
                      className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-600 to-rose-700 py-10 text-4xl font-bold tracking-tight text-white shadow-2xl shadow-rose-500/30 disabled:opacity-60"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <Siren className="w-10 h-10" />
                        SOS
                        <Siren className="w-10 h-10" />
                      </span>
                    </motion.button>

                    <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                      <div className="p-3 rounded-lg bg-slate-800/50">
                        <Shield className="w-5 h-5 mx-auto mb-1 text-indigo-400" />
                        <p className="text-xs text-slate-400">Police</p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-800/50">
                        <Phone className="w-5 h-5 mx-auto mb-1 text-emerald-400" />
                        <p className="text-xs text-slate-400">Contacts</p>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-800/50">
                        <MapPin className="w-5 h-5 mx-auto mb-1 text-rose-400" />
                        <p className="text-xs text-slate-400">Location</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Sidebar */}
      <div className="space-y-4">
        {/* Emergency Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="What Happens When You SOS">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs text-rose-400 font-bold">1</span>
                </div>
                <p className="text-sm text-slate-300">Your location is immediately sent to police</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs text-rose-400 font-bold">2</span>
                </div>
                <p className="text-sm text-slate-300">Emergency contacts receive your location</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs text-rose-400 font-bold">3</span>
                </div>
                <p className="text-sm text-slate-300">Alert appears on police dashboard in real-time</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Safety Tips */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="Safety Tips">
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Stay calm and find a safe location
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Keep your phone charged
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Share your route with trusted contacts
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                Use well-lit, populated routes
              </li>
            </ul>
          </Card>
        </motion.div>

        {/* Emergency Numbers */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Emergency Numbers">
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
                <span className="text-sm text-slate-300">Police</span>
                <span className="font-mono text-rose-400">100</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
                <span className="text-sm text-slate-300">Ambulance</span>
                <span className="font-mono text-rose-400">102</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
                <span className="text-sm text-slate-300">Women Helpline</span>
                <span className="font-mono text-rose-400">1091</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
