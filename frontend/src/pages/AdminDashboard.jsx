import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, Users, MapPin, Activity, AlertTriangle, 
  TrendingUp, Settings, UserCheck, BarChart3, Lock,
  ChevronRight, Trash2, Edit2
} from "lucide-react";

const mockUsers = [
  { _id: "1", name: "Sarah Johnson", email: "sarah@example.com", role: "user", status: "active" },
  { _id: "2", name: "Officer Mike", email: "mike@police.gov", role: "police", status: "active" },
  { _id: "3", name: "Admin Jane", email: "jane@saferoute.com", role: "admin", status: "active" },
  { _id: "4", name: "Emily Davis", email: "emily@example.com", role: "user", status: "inactive" },
];

const mockStats = {
  totalUsers: 5234,
  activeUsers: 4892,
  totalAlerts: 156,
  respondedAlerts: 148,
  routesGenerated: 12543,
  policeOfficers: 24,
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <motion.div 
      className="min-h-screen bg-slate-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-violet-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-slate-400">System Management & Analytics</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-violet-500/10 border border-violet-500/30 rounded-lg">
              <span className="text-violet-400 font-medium">Administrator</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "users", label: "Users", icon: Users },
            { id: "alerts", label: "Alerts", icon: AlertTriangle },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-violet-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Total Users", value: mockStats.totalUsers, icon: Users, color: "indigo" },
                { label: "Active Now", value: mockStats.activeUsers, icon: Activity, color: "green" },
                { label: "Total Alerts", value: mockStats.totalAlerts, icon: AlertTriangle, color: "red" },
                { label: "Responded", value: mockStats.respondedAlerts, icon: UserCheck, color: "blue" },
                { label: "Routes Generated", value: mockStats.routesGenerated, icon: MapPin, color: "violet" },
                { label: "Police Officers", value: mockStats.policeOfficers, icon: Shield, color: "amber" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="p-6 bg-slate-900 rounded-xl border border-slate-800"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">{stat.label}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value.toLocaleString()}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-violet-400" />
                Recent System Activity
              </h3>
              <div className="space-y-3">
                {[
                  { action: "New user registered", user: "Sarah Johnson", time: "2 min ago" },
                  { action: "SOS Alert triggered", user: "Emily Davis", time: "5 min ago" },
                  { action: "Police responded to alert", user: "Officer Mike", time: "8 min ago" },
                  { action: "Route generated", user: "Maria Garcia", time: "12 min ago" },
                  { action: "User shared location", user: "Lisa Wang", time: "15 min ago" },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
                    <div>
                      <p className="text-white text-sm">{activity.action}</p>
                      <p className="text-slate-400 text-xs">by {activity.user}</p>
                    </div>
                    <span className="text-slate-500 text-xs">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <motion.div
            className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">User Management</h3>
              <button className="px-4 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium">
                + Add User
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800/50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {mockUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-slate-800/30">
                      <td className="px-6 py-4 text-white">{user.name}</td>
                      <td className="px-6 py-4 text-slate-400">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          user.role === "admin" ? "bg-violet-500/20 text-violet-400" :
                          user.role === "police" ? "bg-blue-500/20 text-blue-400" :
                          "bg-indigo-500/20 text-indigo-400"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          user.status === "active" ? "bg-green-500/20 text-green-400" : "bg-slate-500/20 text-slate-400"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Alerts Tab */}
        {activeTab === "alerts" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Alert Statistics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Response Rate</span>
                      <span className="text-white">94.9%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: "94.9%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Avg Response Time</span>
                      <span className="text-white">2.3 min</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: "75%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">False Alarms</span>
                      <span className="text-white">3.2%</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500 rounded-full" style={{ width: "3.2%" }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Emergency Types</h3>
                <div className="space-y-3">
                  {[
                    { type: "SOS Alert", count: 89, color: "red" },
                    { type: "Location Share", count: 45, color: "blue" },
                    { type: "Route Check", count: 22, color: "green" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full bg-${item.color}-500`} />
                        <span className="text-white">{item.type}</span>
                      </div>
                      <span className="text-slate-400">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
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
            <h3 className="text-lg font-semibold text-white mb-6">System Settings</h3>
            <div className="space-y-6">
              {[
                { label: "Email Notifications", desc: "Send email alerts for new SOS", enabled: true },
                { label: "Auto-dispatch Police", desc: "Automatically dispatch nearest unit", enabled: false },
                { label: "Public Safety Mode", desc: "Share anonymized safety data", enabled: true },
                { label: "Maintenance Mode", desc: "Disable user registrations", enabled: false },
              ].map((setting, idx) => (
                <div key={idx} className="flex items-center justify-between py-4 border-b border-slate-800 last:border-0">
                  <div>
                    <p className="text-white font-medium">{setting.label}</p>
                    <p className="text-slate-400 text-sm">{setting.desc}</p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-all relative ${
                      setting.enabled ? "bg-violet-600" : "bg-slate-700"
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
    </motion.div>
  );
}
