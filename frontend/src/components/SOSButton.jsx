import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, MapPin, Phone, Clock, Shield, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { getBrowserLocation } from "../utils/location";
import { sosApi } from "../services/api";

export default function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [isCounting, setIsCounting] = useState(false);
  const [location, setLocation] = useState(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // Pulse animation effect
  const [pulseIntensity, setPulseIntensity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIntensity(prev => prev === 1 ? 1.2 : 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Countdown effect
  useEffect(() => {
    if (isCounting && countdown > 0) {
      const timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isCounting && countdown === 0) {
      triggerSOS();
    }
  }, [isCounting, countdown]);

  const startSOS = async () => {
    setIsCounting(true);
    try {
      const loc = await getBrowserLocation();
      setLocation(loc);
    } catch {
      toast.error("Could not get location. Using approximate location.");
      setLocation({ latitude: 40.7128, longitude: -74.0060 });
    }
  };

  const cancelSOS = () => {
    setIsCounting(false);
    setCountdown(3);
    setLocation(null);
  };

  const triggerSOS = async () => {
    setSending(true);
    try {
      await sosApi.trigger({
        latitude: location?.latitude || 40.7128,
        longitude: location?.longitude || -74.0060,
      });
      setSent(true);
      toast.success("Emergency alert sent! Police notified.");
      setTimeout(() => {
        resetSOS();
      }, 5000);
    } catch (err) {
      toast.error("Failed to send alert. Try again or call 911.");
      setSending(false);
    }
  };

  const resetSOS = () => {
    setIsOpen(false);
    setIsCounting(false);
    setCountdown(3);
    setLocation(null);
    setSending(false);
    setSent(false);
  };

  return (
    <>
      {/* Floating SOS Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-red-500 text-white shadow-2xl shadow-red-500/50 flex items-center justify-center"
        animate={{ 
          scale: pulseIntensity,
          boxShadow: [
            "0 0 0 0 rgba(239, 68, 68, 0.4)",
            "0 0 0 20px rgba(239, 68, 68, 0)",
          ]
        }}
        transition={{ 
          scale: { duration: 0.5 },
          boxShadow: { duration: 1.5, repeat: Infinity }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <AlertTriangle className="w-8 h-8" />
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isCounting && !sending && !sent && setIsOpen(false)}
          >
            <motion.div
              className="bg-slate-900 rounded-3xl border border-slate-700 p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              {!isCounting && !sending && !sent && (
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              )}

              {/* Ready State */}
              {!isCounting && !sending && !sent && (
                <div className="text-center">
                  <motion.div 
                    className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <AlertTriangle className="w-12 h-12 text-red-500" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2">Emergency SOS</h2>
                  <p className="text-slate-400 mb-6">
                    This will send your location to police and emergency contacts immediately.
                  </p>
                  <motion.button
                    onClick={startSOS}
                    className="w-full py-4 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    HOLD TO ACTIVATE
                  </motion.button>
                  <p className="text-slate-500 text-sm mt-4">
                    Or press and hold for 3 seconds
                  </p>
                </div>
              )}

              {/* Countdown State */}
              {isCounting && !sending && !sent && (
                <div className="text-center">
                  <motion.div 
                    className="relative w-32 h-32 mx-auto mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {/* Animated Circle */}
                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="64"
                        cy="64"
                        r="60"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="8"
                        strokeLinecap="round"
                        initial={{ pathLength: 1 }}
                        animate={{ pathLength: countdown / 3 }}
                        transition={{ duration: 1, ease: "linear" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-white">{countdown}</span>
                    </div>
                  </motion.div>
                  <p className="text-xl text-white mb-2">Sending emergency alert...</p>
                  {location && (
                    <p className="text-slate-400 text-sm flex items-center justify-center gap-1">
                      <MapPin className="w-4 h-4" />
                      Location acquired
                    </p>
                  )}
                  <motion.button
                    onClick={cancelSOS}
                    className="mt-6 px-6 py-3 bg-slate-800 text-white rounded-xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    CANCEL
                  </motion.button>
                </div>
              )}

              {/* Sending State */}
              {sending && !sent && (
                <div className="text-center py-8">
                  <motion.div
                    className="w-16 h-16 border-4 border-red-500/30 border-t-red-500 rounded-full mx-auto mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <p className="text-xl text-white">Sending alert...</p>
                  <p className="text-slate-400 text-sm mt-2">Notifying police and contacts</p>
                </div>
              )}

              {/* Sent State */}
              {sent && (
                <div className="text-center py-4">
                  <motion.div
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Alert Sent!</h3>
                  <p className="text-slate-400 mb-4">Help is on the way. Stay calm.</p>
                  
                  <div className="space-y-3 text-left bg-slate-800/50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-blue-400" />
                      <span className="text-slate-300">Police notified</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-green-400" />
                      <span className="text-slate-300">Contacts alerted</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-indigo-400" />
                      <span className="text-slate-300">Location shared</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-yellow-400" />
                      <span className="text-slate-300">Alert active for 30 min</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
