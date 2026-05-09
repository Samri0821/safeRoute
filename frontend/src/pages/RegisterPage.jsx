import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Lock, ArrowRight, Shield, ShieldAlert, UserCheck, Eye, EyeOff, CheckCircle2 } from "lucide-react";

const roles = [
  { id: "user", label: "Traveler", icon: User, desc: "Plan routes & track journeys", color: "indigo" },
  { id: "police", label: "Police Officer", icon: ShieldAlert, desc: "Monitor emergency alerts", color: "blue" },
  { id: "admin", label: "Admin", icon: Shield, desc: "Full system access", color: "violet" },
];

export default function RegisterPage() {
  const nav = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [step, setStep] = useState(1);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await register({ name, email, password, role });
      toast.success(`Welcome, ${u.name}! Your account has been created.`);
      if (u.role === "police") nav("/police");
      else nav("/");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  const selectedRole = roles.find(r => r.id === role);
  const RoleIcon = selectedRole?.icon || User;

  return (
    <motion.div 
      className="mx-auto max-w-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <motion.div 
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-2xl shadow-indigo-500/30"
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <UserCheck className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-white">Create Account</h1>
        <p className="text-slate-400 mt-1">Join SafeRoute to travel safely</p>
      </motion.div>

      <Card title="Register">
        <form className="grid gap-4" onSubmit={onSubmit}>
          {/* Name Field */}
          <motion.label 
            className="grid gap-2"
            animate={{ scale: focusedField === 'name' ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-sm text-slate-300 flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-400" />
              Full Name
            </span>
            <div className="relative">
              <input
                className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-11 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                placeholder="John Doe"
                required
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </motion.label>

          {/* Email Field */}
          <motion.label 
            className="grid gap-2"
            animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-sm text-slate-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-400" />
              Email Address
            </span>
            <div className="relative">
              <input
                className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-11 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                type="email"
                placeholder="you@example.com"
                required
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </motion.label>

          {/* Password Field */}
          <motion.label 
            className="grid gap-2"
            animate={{ scale: focusedField === 'password' ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-sm text-slate-300 flex items-center gap-2">
              <Lock className="w-4 h-4 text-indigo-400" />
              Password
            </span>
            <div className="relative">
              <input
                className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-4 py-3 pl-11 pr-11 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </motion.label>

          {/* Role Selection */}
          <div className="grid gap-2">
            <span className="text-sm text-slate-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-400" />
              Select Role
            </span>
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
                        ? `border-${r.color}-500 bg-${r.color}-500/20` 
                        : "border-slate-700 bg-slate-950/50 hover:border-slate-600"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className={`w-5 h-5 mx-auto mb-1 ${isSelected ? `text-${r.color}-400` : "text-slate-500"}`} />
                    <p className={`text-xs font-medium ${isSelected ? "text-white" : "text-slate-400"}`}>{r.label}</p>
                  </motion.button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500">{selectedRole?.desc}</p>
          </div>

          {/* Submit Button */}
          <motion.button
            disabled={loading}
            className="mt-2 relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-500/25 disabled:opacity-60 flex items-center justify-center gap-2"
            type="submit"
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
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>

          {/* Login Link */}
          <motion.p 
            className="text-center text-sm text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Already have an account?{" "}
            <Link 
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors" 
              to="/login"
            >
              Sign in
            </Link>
          </motion.p>
        </form>
      </Card>

      {/* Features */}
      <motion.div 
        className="mt-6 grid grid-cols-3 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {[
          { icon: Shield, text: "Secure Routes" },
          { icon: CheckCircle2, text: "Live Tracking" },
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
    </motion.div>
  );
}

