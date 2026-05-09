import { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, Mail, Phone, MapPin, Shield, Edit2, 
  Clock, AlertTriangle, Navigation, ChevronRight,
  LogOut, Settings
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const mockSOSHistory = [
  { id: "1", date: "2024-01-15", time: "14:32", location: "Downtown Station", status: "resolved" },
  { id: "2", date: "2024-01-10", time: "09:15", location: "University Gate", status: "resolved" },
  { id: "3", date: "2024-01-05", time: "22:45", location: "Shopping Mall", status: "resolved" },
];

const mockRoutes = [
  { id: "1", from: "Home", to: "Work", date: "2024-01-20", safety: 85 },
  { id: "2", from: "Work", to: "Gym", date: "2024-01-19", safety: 92 },
  { id: "3", from: "Home", to: "Airport", date: "2024-01-18", safety: 78 },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <motion.div 
      className="min-h-screen bg-slate-950 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Profile Card */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-center mb-4">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{user?.name || "User"}</h2>
              <p className="text-slate-400 text-sm">{user?.email || "user@example.com"}</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                user?.role === "admin" ? "bg-violet-500/20 text-violet-400" :
                user?.role === "police" ? "bg-blue-500/20 text-blue-400" :
                "bg-indigo-500/20 text-indigo-400"
              }`}>
                {user?.role || "user"}
              </span>
            </div>

            {/* Navigation */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "history", label: "SOS History", icon: AlertTriangle },
                { id: "routes", label: "My Routes", icon: Navigation },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-all ${
                    activeTab === item.id 
                      ? "bg-indigo-500/10 text-indigo-400 border-l-4 border-indigo-500" 
                      : "text-slate-400 hover:bg-slate-800/50 border-l-4 border-transparent"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-6 py-4 text-left text-red-400 hover:bg-red-500/10 transition-all border-l-4 border-transparent"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <motion.div
                className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-white">Personal Information</h3>
                  <motion.button
                    onClick={() => setIsEditing(!isEditing)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg flex items-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Edit2 className="w-4 h-4" />
                    {isEditing ? "Save" : "Edit"}
                  </motion.button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-slate-400 flex items-center gap-2 mb-2">
                      <User className="w-4 h-4" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue={user?.name || "John Doe"}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue={user?.email || "john@example.com"}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 flex items-center gap-2 mb-2">
                      <Phone className="w-4 h-4" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      defaultValue="+1 555-0100"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-400 flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      Location
                    </label>
                    <input
                      type="text"
                      defaultValue="New York, USA"
                      disabled={!isEditing}
                      className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-xl text-white disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Emergency Contacts */}
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-indigo-400" />
                    Emergency Contacts
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: "Mom", phone: "+1 555-0199", relation: "Family" },
                      { name: "Sarah (Sister)", phone: "+1 555-0198", relation: "Family" },
                    ].map((contact, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                            <User className="w-5 h-5 text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{contact.name}</p>
                            <p className="text-slate-400 text-sm">{contact.phone}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded-full text-xs">
                          {contact.relation}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SOS History Tab */}
            {activeTab === "history" && (
              <motion.div
                className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  SOS Alert History
                </h3>
                <div className="space-y-4">
                  {mockSOSHistory.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                          <Shield className="w-6 h-6 text-green-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">SOS Alert #{alert.id}</p>
                          <p className="text-slate-400 text-sm flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alert.location}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs">
                          {alert.status}
                        </span>
                        <p className="text-slate-500 text-xs mt-1">
                          {alert.date} at {alert.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Routes Tab */}
            {activeTab === "routes" && (
              <motion.div
                className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-indigo-400" />
                  Recent Routes
                </h3>
                <div className="space-y-4">
                  {mockRoutes.map((route) => (
                    <div key={route.id} className="p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center">
                            <Navigation className="w-6 h-6 text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{route.from} → {route.to}</p>
                            <p className="text-slate-400 text-sm">{route.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400 text-sm">Safety:</span>
                            <span className={`font-bold ${
                              route.safety >= 80 ? "text-green-400" :
                              route.safety >= 60 ? "text-yellow-400" : "text-red-400"
                            }`}>
                              {route.safety}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <motion.div
                className="bg-slate-900 rounded-2xl border border-slate-800 p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6">Account Settings</h3>
                <div className="space-y-6">
                  {[
                    { label: "Push Notifications", desc: "Receive alerts on your device", enabled: true },
                    { label: "Email Alerts", desc: "Get important updates via email", enabled: true },
                    { label: "Location Services", desc: "Allow location access for safety", enabled: true },
                    { label: "Auto-share Location", desc: "Share with contacts during travel", enabled: false },
                    { label: "Dark Mode", desc: "Use dark theme", enabled: true },
                  ].map((setting, idx) => (
                    <div key={idx} className="flex items-center justify-between py-4 border-b border-slate-800 last:border-0">
                      <div>
                        <p className="text-white font-medium">{setting.label}</p>
                        <p className="text-slate-400 text-sm">{setting.desc}</p>
                      </div>
                      <button
                        className={`w-12 h-6 rounded-full transition-all relative ${
                          setting.enabled ? "bg-indigo-600" : "bg-slate-700"
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                            setting.enabled ? "left-7" : "left-1"
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
