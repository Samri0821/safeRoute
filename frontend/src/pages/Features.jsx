import { motion } from "framer-motion";
import { 
  Navigation, MapPin, Activity, AlertTriangle, Shield, 
  Bell, Clock, Users, Smartphone, Lock, Zap, Heart
} from "lucide-react";

const mainFeatures = [
  {
    icon: Navigation,
    title: "Smart Route Planning",
    desc: "AI-powered algorithm analyzes crime data, lighting conditions, and traffic patterns to suggest the safest routes.",
    color: "indigo"
  },
  {
    icon: Activity,
    title: "Live GPS Tracking",
    desc: "Real-time location sharing with trusted contacts. Automatic alerts if you deviate from your planned route.",
    color: "violet"
  },
  {
    icon: AlertTriangle,
    title: "Emergency SOS",
    desc: "One-tap emergency alert sends your location to police and emergency contacts instantly.",
    color: "red"
  },
  {
    icon: Shield,
    title: "Safety Score",
    desc: "Every route is rated with a safety score based on multiple factors including crime rates and lighting.",
    color: "green"
  }
];

const additionalFeatures = [
  { icon: Bell, title: "Smart Notifications", desc: "Get alerts about unsafe areas nearby" },
  { icon: Clock, title: "ETA Sharing", desc: "Share arrival time with family automatically" },
  { icon: Users, title: "Trusted Contacts", desc: "Add emergency contacts for quick alerts" },
  { icon: Smartphone, title: "Offline Mode", desc: "Basic features work without internet" },
  { icon: Lock, title: "Privacy First", desc: "End-to-end encrypted location data" },
  { icon: Zap, title: "Quick Actions", desc: "Widget support for instant SOS access" }
];

export default function Features() {
  return (
    <motion.div 
      className="min-h-screen bg-slate-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Powerful Features for{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Your Safety
              </span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Everything you need to travel with confidence, backed by cutting-edge technology 
              and 24/7 monitoring.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {mainFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                className="group p-8 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-400`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">More Features</h2>
            <p className="text-slate-400">Additional tools to enhance your safety experience</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-indigo-500/30 transition-all flex items-start gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-slate-400 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Built with Modern Tech</h2>
            <p className="text-slate-400">Cutting-edge technology stack for reliability and performance</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "React.js", "Node.js", "MongoDB", "Socket.io",
              "Tailwind CSS", "Google Maps", "JWT Auth", "Express.js"
            ].map((tech, idx) => (
              <motion.div
                key={idx}
                className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(99, 102, 241, 0.5)" }}
              >
                <p className="text-white font-medium">{tech}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-indigo-900 via-slate-900 to-violet-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Heart className="w-16 h-16 text-pink-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Experience These Features Today
            </h2>
            <p className="text-slate-300 mb-8">
              Join SafeRoute and discover a safer way to travel.
            </p>
            <motion.button
              onClick={() => window.location.href = "/register"}
              className="px-8 py-4 bg-white text-indigo-900 font-semibold rounded-xl hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Free
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
