import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { sosApi } from "../services/api";
import { AlertTriangle, X, Shield } from "lucide-react";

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

export default function FloatingSOS({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  async function onSos() {
    if (!user) {
      toast.error("Please login to use SOS");
      return;
    }
    
    setLoading(true);
    try {
      const location = await getBrowserLocation();
      const res = await sosApi.trigger({ location });
      toast.success("SOS triggered! Police have been notified.");
      if (res?.notified_contacts?.length) {
        toast("Emergency contacts notified");
      }
      setIsOpen(false);
    } catch (e) {
      toast.error(e?.response?.data?.error || e?.message || "Failed to trigger SOS");
    } finally {
      setLoading(false);
    }
  }

  function startCountdown() {
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onSos();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  return (
    <>
      {/* Floating SOS Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-rose-600 text-white shadow-2xl flex items-center justify-center border-4 border-rose-400/30"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(225, 29, 72, 0.4)",
            "0 0 0 20px rgba(225, 29, 72, 0)",
          ],
        }}
        transition={{
          boxShadow: {
            duration: 1.5,
            repeat: Infinity,
          },
        }}
      >
        <AlertTriangle className="w-7 h-7" />
      </motion.button>

      {/* SOS Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !loading && !countdown && setIsOpen(false)}
          >
            <motion.div
              className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-rose-500/30 p-6 shadow-2xl"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => !loading && !countdown && setIsOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-slate-800 transition-colors"
                disabled={loading || countdown > 0}
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <motion.div
                  className="w-20 h-20 rounded-full bg-rose-500/20 flex items-center justify-center border-2 border-rose-500/50"
                  animate={{
                    scale: countdown > 0 ? [1, 1.2, 1] : 1,
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: countdown > 0 ? Infinity : 0,
                  }}
                >
                  <Shield className="w-10 h-10 text-rose-500" />
                </motion.div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-center text-white mb-2">
                Emergency SOS
              </h2>
              <p className="text-slate-400 text-center mb-6">
                {countdown > 0 
                  ? `Sending alert in ${countdown}...` 
                  : "This will immediately notify police with your location."}
              </p>

              {/* Location Preview */}
              {!loading && countdown === 0 && (
                <div className="bg-slate-800/50 rounded-lg p-3 mb-6 border border-slate-700">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Your current location will be shared
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  disabled={loading || countdown > 0}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-800 text-slate-300 font-medium hover:bg-slate-700 disabled:opacity-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={countdown === 0 ? startCountdown : undefined}
                  disabled={loading}
                  className="flex-1 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-500 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      Sending...
                    </>
                  ) : countdown > 0 ? (
                    <span className="text-2xl">{countdown}</span>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5" />
                      SOS
                    </>
                  )}
                </button>
              </div>

              {/* Police Info */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Direct connection to police dispatch
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
