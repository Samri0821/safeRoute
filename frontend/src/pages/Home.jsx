import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  Shield, MapPin, Navigation, Activity, AlertTriangle, 
  Users, Clock, ChevronRight, ArrowRight, ShieldCheck,
  Map as MapIcon, Phone, Eye, Heart
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { routeService } from "../services/routeService";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [start, setStart] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFindRoutes = async () => {
    if (!start.trim() || !destination.trim()) {
      toast.error("Please enter both start and destination");
      return;
    }
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const data = await routeService.generate({ start, destination });
      sessionStorage.setItem("saferoute_last_routes", JSON.stringify(data));
      toast.success("Routes generated successfully!");
      navigate("/routes");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to generate routes");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Navigation, title: "Smart Routing", desc: "AI-powered safe route suggestions" },
    { icon: Activity, title: "Live Tracking", desc: "Real-time location monitoring" },
    { icon: AlertTriangle, title: "Emergency SOS", desc: "One-tap emergency alerts" },
    { icon: Eye, title: "Police Dashboard", desc: "24/7 emergency monitoring" }
  ];

  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "99.9%", label: "Uptime" },
    { value: "2min", label: "Avg Response" },
    { value: "100+", label: "Police Stations" }
  ];

  return (
    <motion.div 
      className="min-h-screen"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 lg:py-32">
        {/* Background Pattern - Professional Women Theme */}
        <div className="absolute inset-0">
          {/* Abstract professional silhouettes pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%236366f1;stop-opacity:0.5' /%3E%3Cstop offset='100%25' style='stop-color:%238b5cf6;stop-opacity:0.3' /%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='60' r='25' fill='url(%23grad)'/%3E%3Cpath d='M100 90 Q70 140 50 180 L150 180 Q130 140 100 90' fill='url(%23grad)'/%3E%3C/svg%3E")`,
            backgroundSize: '150px 150px'
          }} />
          
          {/* Gradient overlay for professional feel */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-purple-900/60 to-slate-900/80" />
          
          {/* Animated circles representing community */}
          <motion.div 
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-violet-500/20 blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-pink-500/10 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants}>
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Trusted by 50,000+ Women</span>
              </motion.div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Travel Safe with{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  SafeRoute
                </span>
              </h1>
              
              <p className="text-lg text-slate-300 mb-8 max-w-lg">
                Intelligent route planning, real-time tracking, and emergency SOS alerts. 
                Your safety companion for every journey.
              </p>

              {/* Route Search */}
              <motion.div 
                className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700"
                variants={itemVariants}
              >
                <div className="space-y-4">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
                    <input
                      type="text"
                      value={start}
                      onChange={(e) => setStart(e.target.value)}
                      placeholder="Start location (e.g., Downtown)"
                      className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-violet-400" />
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Destination (e.g., University)"
                      className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
                    />
                  </div>
                  <motion.button
                    onClick={handleFindRoutes}
                    disabled={loading}
                    className="w-full py-3 px-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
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
                        <span>Find Safe Routes</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Image/Illustration */}
            <motion.div 
              className="hidden lg:block"
              variants={itemVariants}
            >
              <div className="relative">
                {/* Main Circle */}
                <motion.div 
                  className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/30 flex items-center justify-center"
                  animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Shield className="w-32 h-32 text-indigo-400" />
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute top-10 right-10 bg-slate-800/80 backdrop-blur p-4 rounded-xl border border-slate-700"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Route Verified</p>
                      <p className="text-slate-400 text-xs">98% Safety Score</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-20 left-0 bg-slate-800/80 backdrop-blur p-4 rounded-xl border border-slate-700"
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">Live Tracking</p>
                      <p className="text-slate-400 text-xs">2.4k Active Now</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-slate-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Why Choose SafeRoute?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Comprehensive safety features designed to protect you on every journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="group p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center mb-4 group-hover:from-indigo-500/30 group-hover:to-violet-500/30 transition-all">
                  <feature.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-slate-400">Simple steps to stay safe</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", icon: MapIcon, title: "Plan Route", desc: "Enter your destination" },
              { step: "02", icon: Shield, title: "Get Safe Path", desc: "AI finds safest route" },
              { step: "03", icon: Activity, title: "Track Journey", desc: "Real-time monitoring" },
              { step: "04", icon: Phone, title: "Emergency Help", desc: "One-tap SOS alerts" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-indigo-400 font-bold text-sm mb-2">Step {item.step}</span>
                  <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-indigo-500/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Heart className="w-16 h-16 text-pink-400 mx-auto mb-6" />
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Travel Safe?
            </h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">
              Join thousands of women who trust SafeRoute for their daily commute and travel safety.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => navigate(user ? "/routes" : "/register")}
                className="px-8 py-4 bg-white text-indigo-900 font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {user ? "Find Safe Routes" : "Get Started Free"}
                <ChevronRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => navigate("/about")}
                className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
