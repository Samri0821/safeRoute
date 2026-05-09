import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { 
  Shield, AlertTriangle, MapPin, Clock, CheckCircle2, 
  Navigation, Phone, User, Activity, Filter, RefreshCw,
  Radio, Siren, Car
} from "lucide-react";
import { policeApi } from "../services/api";

// Mock alerts data
const mockAlerts = [
  { _id: "1", user: { name: "Sarah Johnson", phone: "+1 555-0101" }, location: { lat: 40.7128, lng: -74.006 }, timestamp: new Date(Date.now() - 5 * 60000).toISOString(), status: "pending" },
  { _id: "2", user: { name: "Emily Davis", phone: "+1 555-0102" }, location: { lat: 40.7589, lng: -73.9851 }, timestamp: new Date(Date.now() - 15 * 60000).toISOString(), status: "responded" },
  { _id: "3", user: { name: "Maria Garcia", phone: "+1 555-0103" }, location: { lat: 40.7282, lng: -73.7949 }, timestamp: new Date(Date.now() - 2 * 60000).toISOString(), status: "pending" },
];

export default function PoliceDashboard() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const filteredAlerts = useMemo(() => {
    if (filter === "all") return alerts;
    return alerts.filter(a => a.status === filter);
  }, [alerts, filter]);

  const stats = useMemo(() => ({
    total: alerts.length,
    pending: alerts.filter(a => a.status === "pending").length,
    responded: alerts.filter(a => a.status === "responded").length,
  }), [alerts]);

  const respondToAlert = async (id) => {
    setLoading(true);
    try {
      await policeApi.respond(id);
      setAlerts(prev => prev.map(a => a._id === id ? { ...a, status: "responded" } : a));
      if (selectedAlert?._id === id) {
        setSelectedAlert(prev => ({ ...prev, status: "responded" }));
      }
      toast.success("Alert marked as responded");
    } catch (err) {
      toast.error("Failed to respond to alert");
    } finally {
      setLoading(false);
    }
  };

  const refreshAlerts = () => {
    setLoading(true);
    setTimeout(() => {
      setLastUpdate(new Date());
      setLoading(false);
      toast.success("Alerts refreshed");
    }, 1000);
  };

  return (
    <motion.div 
      className="min-h-screen bg-slate-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Police Command Center</h1>
                <p className="text-slate-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Live Emergency Monitoring
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <motion.button
                onClick={refreshAlerts}
                disabled={loading}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg flex items-center gap-2 hover:bg-slate-700 disabled:opacity-60"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </motion.button>
              <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <span className="text-blue-400 font-medium">Officer on Duty</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Alerts", value: stats.total, icon: Activity, color: "indigo" },
            { label: "Pending", value: stats.pending, icon: AlertTriangle, color: "red" },
            { label: "Responded", value: stats.responded, icon: CheckCircle2, color: "green" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className={`p-6 bg-slate-900 rounded-xl border border-slate-800`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Alerts List */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Filters */}
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <span className="text-white font-medium">Live SOS Alerts</span>
                </div>
                <div className="flex gap-2">
                  {["all", "pending", "responded"].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium capitalize transition-all ${
                        filter === f 
                          ? "bg-indigo-500 text-white" 
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Alert Items */}
              <div className="divide-y divide-slate-800">
                <AnimatePresence mode="popLayout">
                  {filteredAlerts.map((alert, idx) => (
                    <motion.div
                      key={alert._id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className={`p-4 cursor-pointer transition-all ${
                        selectedAlert?._id === alert._id 
                          ? "bg-indigo-500/10 border-l-4 border-indigo-500" 
                          : "hover:bg-slate-800/50 border-l-4 border-transparent"
                      }`}
                      onClick={() => setSelectedAlert(alert)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            alert.status === "pending" 
                              ? "bg-red-500/20" 
                              : "bg-green-500/20"
                          }`}>
                            {alert.status === "pending" ? (
                              <Siren className="w-5 h-5 text-red-400 animate-pulse" />
                            ) : (
                              <CheckCircle2 className="w-5 h-5 text-green-400" />
                            )}
                          </div>
                          <div>
                            <p className="text-white font-medium">{alert.user.name}</p>
                            <p className="text-slate-400 text-sm flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            alert.status === "pending" 
                              ? "bg-red-500/20 text-red-400" 
                              : "bg-green-500/20 text-green-400"
                          }`}>
                            {alert.status}
                          </span>
                          <p className="text-slate-500 text-xs mt-1">
                            {new Date(alert.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>

                      {alert.status === "pending" && (
                        <div className="mt-3 flex gap-2">
                          <motion.button
                            onClick={(e) => { e.stopPropagation(); respondToAlert(alert._id); }}
                            disabled={loading}
                            className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Car className="w-4 h-4" />
                            Dispatch Unit
                          </motion.button>
                          <motion.button
                            onClick={(e) => { e.stopPropagation(); respondToAlert(alert._id); }}
                            disabled={loading}
                            className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium disabled:opacity-60"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Mark Responded
                          </motion.button>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {filteredAlerts.length === 0 && (
                  <div className="p-8 text-center text-slate-500">
                    <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No {filter !== "all" ? filter : ""} alerts</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Alert Details */}
            <AnimatePresence mode="wait">
              {selectedAlert ? (
                <motion.div
                  key={selectedAlert._id}
                  className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{selectedAlert.user.name}</h3>
                      <p className="text-slate-400 text-sm">ID: {selectedAlert._id}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-slate-800/50 rounded-xl">
                      <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Location
                      </p>
                      <p className="text-white font-mono">
                        {selectedAlert.location.lat.toFixed(6)}, {selectedAlert.location.lng.toFixed(6)}
                      </p>
                    </div>

                    <div className="p-4 bg-slate-800/50 rounded-xl">
                      <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Contact
                      </p>
                      <p className="text-white">{selectedAlert.user.phone}</p>
                    </div>

                    <div className="p-4 bg-slate-800/50 rounded-xl">
                      <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Alert Time
                      </p>
                      <p className="text-white">
                        {new Date(selectedAlert.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {selectedAlert.status === "pending" && (
                    <motion.button
                      onClick={() => respondToAlert(selectedAlert._id)}
                      disabled={loading}
                      className="w-full mt-6 py-3 bg-blue-600 text-white rounded-xl font-medium disabled:opacity-60"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? "Processing..." : "Dispatch & Respond"}
                    </motion.button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Radio className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-400">Select an alert to view details</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mini Map */}
            <motion.div 
              className="bg-slate-900 rounded-2xl border border-slate-800 p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-indigo-400" />
                Incident Map
              </h3>
              <div className="relative h-48 bg-slate-950 rounded-xl overflow-hidden">
                {/* Grid Background */}
                <div className="absolute inset-0" style={{
                  backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.5) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(30, 41, 59, 0.5) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }} />
                
                {/* Incident Points */}
                {alerts.map((alert, idx) => (
                  <motion.div
                    key={alert._id}
                    className={`absolute w-4 h-4 rounded-full ${
                      alert.status === "pending" 
                        ? "bg-red-500 animate-pulse" 
                        : "bg-green-500"
                    }`}
                    style={{
                      left: `${20 + (idx * 25)}%`,
                      top: `${30 + (idx * 15)}%`
                    }}
                    whileHover={{ scale: 1.5 }}
                  >
                    <div className={`absolute inset-0 rounded-full ${
                      alert.status === "pending" 
                        ? "bg-red-500" 
                        : "bg-green-500"
                    } animate-ping opacity-75`} />
                  </motion.div>
                ))}

                {/* Police Station */}
                <div className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                  <Shield className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="flex justify-center gap-4 mt-3 text-xs">
                <span className="flex items-center gap-1 text-red-400">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  Pending
                </span>
                <span className="flex items-center gap-1 text-green-400">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Responded
                </span>
                <span className="flex items-center gap-1 text-blue-400">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  Station
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
