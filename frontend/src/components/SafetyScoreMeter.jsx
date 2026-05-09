import { motion } from "framer-motion";

export default function SafetyScoreMeter({ score, size = 120 }) {
  const getColor = (s) => {
    if (s >= 70) return { main: "#10b981", bg: "rgba(16, 185, 129, 0.2)", label: "Safe" };
    if (s >= 40) return { main: "#f59e0b", bg: "rgba(245, 158, 11, 0.2)", label: "Moderate" };
    return { main: "#ef4444", bg: "rgba(239, 68, 68, 0.2)", label: "Risky" };
  };

  const colors = getColor(score);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex flex-col items-center">
      <div style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.bg}
            strokeWidth={strokeWidth}
          />
          {/* Progress Circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.main}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold"
            style={{ color: colors.main }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {score}
          </motion.span>
          <span className="text-xs text-slate-400">/100</span>
        </div>
      </div>
      
      {/* Label */}
      <motion.div
        className="mt-2 px-3 py-1 rounded-full text-sm font-medium"
        style={{ 
          backgroundColor: colors.bg,
          color: colors.main,
          border: `1px solid ${colors.main}40`
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {colors.label}
      </motion.div>
    </div>
  );
}
