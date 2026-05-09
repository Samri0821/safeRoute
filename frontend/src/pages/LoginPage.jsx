import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Card from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, ArrowRight, Shield, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await login(email, password);
      toast.success(`Welcome back, ${u.name}!`);
      if (u.role === "police") nav("/police");
      else nav("/");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div 
      className="mx-auto max-w-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo Header */}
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
          <Shield className="w-8 h-8 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-white">Welcome Back</h1>
        <p className="text-slate-400 mt-1">Sign in to continue to SafeRoute</p>
      </motion.div>

      <Card title="Login">
        <form className="grid gap-4" onSubmit={onSubmit}>
          {/* Email Field */}
          <motion.label 
            className="grid gap-2"
            animate={{ scale: focusedField === 'email' ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-sm text-slate-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-400" />
              Email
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
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>

          {/* Register Link */}
          <motion.p 
            className="text-center text-sm text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Don't have an account?{" "}
            <Link 
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors" 
              to="/register"
            >
              Create one
            </Link>
          </motion.p>
        </form>
      </Card>

      {/* Demo Credentials */}
      <motion.div 
        className="mt-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-xs text-slate-500 text-center">
          <span className="font-medium">Demo:</span> Login with any registered account or{" "}
          <button 
            onClick={() => { setEmail("demo@example.com"); setPassword("password"); }}
            className="text-indigo-400 hover:underline"
          >
            auto-fill demo credentials
          </button>
        </p>
      </motion.div>
    </motion.div>
  );
}

