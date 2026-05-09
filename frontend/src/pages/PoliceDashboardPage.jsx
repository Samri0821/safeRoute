import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { policeApi } from "../services/api";
import { AlertTriangle, CheckCircle2, Clock, MapPin, Users, Shield, Activity, Navigation } from "lucide-react";

function statusBadge(status) {
  if (status === "Responded") return "border-emerald-500/30 bg-emerald-500/15 text-emerald-200";
  return "border-rose-500/30 bg-rose-500/15 text-rose-200";
}

export default function PoliceDashboardPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filter, setFilter] = useState("all"); // all, pending, responded
  const [lastUpdate, setLastUpdate] = useState(new Date());

  async function load() {
    try {
      const res = await policeApi.alerts();
      setItems(res.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.error || "Failed to load alerts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const t = setInterval(() => {
      load();
      setLastUpdate(new Date());
    }, 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter(item => item.status.toLowerCase() === filter);
  }, [items, filter]);

  const stats = useMemo(() => ({
    total: items.length,
    pending: items.filter(i => i.status === "Pending").length,
    responded: items.filter(i => i.status === "Responded").length,
  }), [items]);

  async function mark(id) {
    setBusyId(id);
    try {
      await policeApi.markResponded(id);
      toast.success("Alert marked as responded");
      await load();
    } catch (e) {
      toast.error(e?.response?.data?.error || "Failed to update alert");
    } finally {
      setBusyId(null);
    }
  }

  function simulateDispatch(alert) {
    toast.success(`Dispatch unit sent to alert #${alert.id.slice(-4)}`);
  }

  return (
    <motion.div 
      className="grid gap-4 lg:grid-cols-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Main Alerts Section */}
      <div className="lg:col-span-2 space-y-4">
        {/* Stats Bar */}
        <motion.div 
          className="grid grid-cols-3 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stats.total}</div>
                <div className="text-xs text-slate-400">Total Alerts</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-rose-400">{stats.pending}</div>
                <div className="text-xs text-slate-400">Pending</div>
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 rounded-xl border border-slate-800 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-400">{stats.responded}</div>
                <div className="text-xs text-slate-400">Responded</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Alerts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card 
            title="Live SOS Alerts"
            right={
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">
                  Updated {lastUpdate.toLocaleTimeString()}
                </span>
                <motion.div 
                  className="w-2 h-2 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            }
          >
            {/* Filter Tabs */}
            <div className="flex gap-2 mb-4">
              {["all", "pending", "responded"].map((f) => (
                <motion.button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${
                    filter === f 
                      ? "bg-indigo-600 text-white" 
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {f}
                </motion.button>
              ))}
            </div>

            {loading && items.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-slate-400">
                <motion.div
                  className="w-6 h-6 border-2 border-slate-600 border-t-indigo-500 rounded-full mr-3"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Loading alerts...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No {filter !== "all" ? filter : ""} alerts found</p>
              </div>
            ) : (
              <div className="grid gap-3 max-h-96 overflow-y-auto pr-2">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((a, idx) => (
                    <motion.div 
                      key={a.id} 
                      className={`rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAlert?.id === a.id 
                          ? "border-indigo-500/50 bg-indigo-500/10" 
                          : a.status === "Pending" 
                            ? "border-rose-500/30 bg-rose-500/5" 
                            : "border-slate-800 bg-slate-950/40"
                      }`}
                      onClick={() => setSelectedAlert(a)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: idx * 0.05 }}
                      layout
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                              {a.user?.name?.[0] || "?"}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-200">
                                {a.user?.name || "Unknown user"}
                              </div>
                              <div className="text-xs text-slate-500">{a.user?.email || ""}</div>
                            </div>
                          </div>
                          
                          <div className="mt-2 space-y-1 text-sm">
                            <div className="flex items-center gap-2 text-slate-400">
                              <MapPin className="w-3 h-3" />
                              <span className="font-mono text-slate-300">
                                {a.location?.lat?.toFixed(6)}, {a.location?.lng?.toFixed(6)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-400">
                              <Clock className="w-3 h-3" />
                              <span>{a.timestamp ? new Date(a.timestamp).toLocaleString() : "—"}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <span className={`rounded-full border px-2 py-1 text-xs font-medium flex items-center gap-1 ${statusBadge(a.status)}`}>
                            {a.status === "Pending" ? (
                              <AlertTriangle className="w-3 h-3" />
                            ) : (
                              <CheckCircle2 className="w-3 h-3" />
                            )}
                            {a.status}
                          </span>
                          
                          {a.status === "Pending" && (
                            <div className="flex gap-2 mt-2">
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  simulateDispatch(a);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs hover:bg-indigo-500 transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                <Navigation className="w-3 h-3 inline mr-1" />
                                Dispatch
                              </motion.button>
                              <motion.button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  mark(a.id);
                                }}
                                disabled={busyId === a.id}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs hover:bg-emerald-500 transition-colors disabled:opacity-50"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                {busyId === a.id ? (
                                  <motion.div
                                    className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full inline mr-1"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                  />
                                ) : (
                                  <CheckCircle2 className="w-3 h-3 inline mr-1" />
                                )}
                                Respond
                              </motion.button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Alert ID */}
                      <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-mono">
                          Alert #{a.id.slice(-8).toUpperCase()}
                        </span>
                        {a.status === "Pending" && (
                          <motion.div
                            className="w-2 h-2 rounded-full bg-rose-500"
                            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Sidebar - Alert Details & Map */}
      <div className="space-y-4">
        {/* Alert Detail Card */}
        <AnimatePresence mode="wait">
          {selectedAlert ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card title="Alert Details">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold">
                      {selectedAlert.user?.name?.[0] || "?"}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200">{selectedAlert.user?.name || "Unknown"}</p>
                      <p className="text-xs text-slate-400">{selectedAlert.user?.email}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <MapPin className="w-4 h-4" />
                      GPS Coordinates
                    </div>
                    <p className="font-mono text-sm text-slate-200">
                      {selectedAlert.location?.lat?.toFixed(6)}, {selectedAlert.location?.lng?.toFixed(6)}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <Clock className="w-4 h-4" />
                      Triggered
                    </div>
                    <p className="text-sm text-slate-200">
                      {new Date(selectedAlert.timestamp).toLocaleString()}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {Math.floor((Date.now() - new Date(selectedAlert.timestamp)) / 60000)} minutes ago
                    </p>
                  </div>

                  {selectedAlert.status === "Pending" && (
                    <motion.div 
                      className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30"
                      animate={{ backgroundColor: ["rgba(244, 63, 94, 0.1)", "rgba(244, 63, 94, 0.2)", "rgba(244, 63, 94, 0.1)"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="flex items-center gap-2 text-rose-400">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="text-sm font-medium">Action Required</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card title="Alert Details">
                <div className="text-center py-8 text-slate-400">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Select an alert to view details</p>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mini Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="Incident Map">
            <div className="relative h-48 bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg overflow-hidden border border-slate-700">
              {/* Grid */}
              <svg className="absolute inset-0 w-full h-full opacity-10">
                <defs>
                  <pattern id="policeGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-400"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#policeGrid)" />
              </svg>

              {/* Incident Points */}
              {items.map((alert, idx) => {
                const x = 10 + (idx % 3) * 30 + Math.random() * 10;
                const y = 20 + Math.floor(idx / 3) * 25 + Math.random() * 10;
                return (
                  <motion.div
                    key={alert.id}
                    className="absolute"
                    style={{ left: `${x}%`, top: `${y}%` }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      alert.status === "Pending" 
                        ? "bg-rose-500 animate-pulse" 
                        : "bg-emerald-500"
                    }`}>
                      <AlertTriangle className="w-2 h-2 text-white" />
                    </div>
                    {alert.status === "Pending" && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-rose-500"
                        animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                );
              })}

              {/* Police Station */}
              <div className="absolute bottom-4 right-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 text-center">Station</p>
              </div>
            </div>
            
            <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <span>Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Responded</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Station</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

