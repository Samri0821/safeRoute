import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { 
  User, Mail, Lock, ArrowRight, Shield, ShieldAlert, 
  UserCheck, Eye, EyeOff, CheckCircle2, MapPin
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const roles = [
  { id: "user", label: "Traveler", icon: User, desc: "Plan routes & track journeys", color: "indigo" },
  { id: "police", label: "Police", icon: ShieldAlert, desc: "Monitor emergency alerts", color: "blue" },
  { id: "admin", label: "Admin", icon: Shield, desc: "Full system access", color: "violet" },
];

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [agreed, setAgreed] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (!agreed) {
      toast.error("Please agree to the terms");
      return;
    }
    setLoading(true);
    try {
      const u = await register({ name, email, password, role });
      toast.success(`Welcome, ${u.name}! Account created.`);
      if (u.role === "police") navigate("/police");
      else if (u.role === "admin") navigate("/admin");
      else navigate("/");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  const selectedRole = roles.find(r => r.id === role);

  return (
    <motion.div 
      className="min-h-screen bg-slate-950 py-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div 
            className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <UserCheck className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-slate-400 mt-2">Join SafeRoute to travel safely</p>
        </motion.div>

        {/* Register Card */}
        <motion.div 
          className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <form className="space-y-6" onSubmit={onSubmit}>
            {/* Name Field */}
            <motion.div 
              className="space-y-2"
              animate={{ scale: focusedField === 'name' ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-400" />
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white placeholder-slate-500"
                  required
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              </div>
            </motion.div>

            {/* Email Field */}
            <motion.div 
              className="space-y-2"
              animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white placeholder-slate-500"
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              </div>
            </motion.div>

            {/* Password Field */}
            <motion.div 
              className="space-y-2"
              animate={{ scale: focusedField === 'password' ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-400" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-12 pr-12 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all text-white placeholder-slate-500"
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </motion.div>

            {/* Role Selection */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300 flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                Select Role
              </label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const isSelected = role === r.id;
                  return (
                    <motion.button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isSelected 
                          ? "border-indigo-500 bg-indigo-500/20" 
                          : "border-slate-700 bg-slate-950/50 hover:border-slate-600"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className={`w-5 h-5 mx-auto mb-1 ${isSelected ? "text-indigo-400" : "text-slate-500"}`} />
                      <p className={`text-xs font-medium ${isSelected ? "text-white" : "text-slate-400"}`}>{r.label}</p>
                    </motion.button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500">{selectedRole?.desc}</p>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center transition-all ${
                  agreed 
                    ? "bg-indigo-500 border-indigo-500" 
                    : "border-slate-600 bg-slate-950/50"
                }`}
              >
                {agreed && <CheckCircle2 className="w-3 h-3 text-white" />}
              </button>
              <p className="text-sm text-slate-400">
                I agree to the{" "}
                <a href="#" className="text-indigo-400 hover:underline">Terms of Service</a>
                {" "}and{" "}
                <a href="#" className="text-indigo-400 hover:underline">Privacy Policy</a>
              </p>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading || !agreed}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-indigo-500/25"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </form>

          {/* Login Link */}
          <p className="text-center text-slate-400 mt-6">
            Already have an account?{" "}
            <Link 
              to="/login"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Sign in
            </Link>
          </p>
        </motion.div>

        {/* Features */}
        <motion.div 
          className="mt-6 grid grid-cols-3 gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { icon: Shield, text: "Secure Routes" },
            { icon: MapPin, text: "Live Tracking" },
            { icon: UserCheck, text: "SOS Alerts" },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
            >
              <feature.icon className="w-5 h-5 mx-auto mb-1 text-indigo-400" />
              <p className="text-xs text-slate-400">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
