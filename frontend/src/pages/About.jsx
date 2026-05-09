import { motion } from "framer-motion";
import { Shield, Heart, Users, Target, Globe, Award } from "lucide-react";

const values = [
  { icon: Shield, title: "Safety First", desc: "Your security is our top priority. Every feature is designed with protection in mind." },
  { icon: Heart, title: "Care & Support", desc: "We're here for you 24/7 with compassionate support and rapid emergency response." },
  { icon: Users, title: "Community", desc: "Join a community of women looking out for each other across the globe." },
  { icon: Target, title: "Innovation", desc: "Cutting-edge technology to predict risks and provide real-time safety solutions." }
];

const team = [
  { name: "Sarah Johnson", role: "Founder & CEO", image: "SJ" },
  { name: "Dr. Emily Chen", role: "Safety Director", image: "EC" },
  { name: "Maria Garcia", role: "Tech Lead", image: "MG" },
  { name: "Lisa Williams", role: "Community Manager", image: "LW" }
];

export default function About() {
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
              Our Mission
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              SafeRoute was born from a simple belief: every woman deserves to travel 
              without fear. We're building technology that empowers, protects, and connects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-300">
                <p>
                  Founded in 2023, SafeRoute emerged from a personal experience that highlighted 
                  the gaps in women's safety during travel. Our founder, after witnessing a 
                  friend face a dangerous situation, decided to create a solution.
                </p>
                <p>
                  What started as a simple route planner has evolved into a comprehensive safety 
                  platform serving over 50,000 women worldwide. We've partnered with law enforcement, 
                  safety experts, and community leaders to build something truly impactful.
                </p>
                <p>
                  Today, SafeRoute is more than an app—it's a movement toward safer streets, 
                  empowered travelers, and a world where women can move freely.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "50K+", label: "Active Users" },
                  { value: "100+", label: "Cities Covered" },
                  { value: "2min", label: "Response Time" },
                  { value: "24/7", label: "Support" }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 text-center"
                    whileHover={{ scale: 1.05, borderColor: "rgba(99, 102, 241, 0.5)" }}
                  >
                    <p className="text-3xl font-bold text-indigo-400">{stat.value}</p>
                    <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-slate-400">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards/Recognition */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Award className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Recognition</h2>
            <p className="text-slate-400">Awards and achievements we're proud of</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { award: "Best Safety App 2024", org: "Tech Safety Awards" },
              { award: "Innovation in Security", org: "Global Tech Summit" },
              { award: "Women's Choice Award", org: "Women in Tech Foundation" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="p-6 bg-gradient-to-br from-indigo-900/50 to-violet-900/50 rounded-xl border border-indigo-500/30 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <p className="text-white font-semibold mb-1">{item.award}</p>
                <p className="text-indigo-400 text-sm">{item.org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Our Team</h2>
            <p className="text-slate-400">Passionate people working for your safety</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-2xl font-bold text-white">
                  {member.image}
                </div>
                <h3 className="text-white font-semibold">{member.name}</h3>
                <p className="text-slate-400 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
