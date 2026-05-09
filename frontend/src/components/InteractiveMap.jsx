import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function InteractiveMap({ routes, selectedRoute, onSelectRoute, start, destination }) {
  const [animatedDots, setAnimatedDots] = useState([]);
  
  // Generate animated traffic/points on map
  useEffect(() => {
    const dots = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
      delay: i * 0.3,
    }));
    setAnimatedDots(dots);
  }, []);

  const routeColors = {
    Shortest: "#3b82f6", // blue
    Fastest: "#8b5cf6", // violet
    Safest: "#10b981", // emerald
  };

  const routePaths = {
    Shortest: "M 15 80 Q 40 40 85 15",
    Fastest: "M 15 80 Q 50 60 85 15",
    Safest: "M 15 80 Q 30 30 50 50 Q 70 30 85 15",
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden border border-slate-700">
      {/* Map Grid Background */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-400"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Streets/Blocks */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 right-0 h-8 bg-slate-700/30 transform -rotate-6"></div>
        <div className="absolute top-1/2 left-0 right-0 h-6 bg-slate-700/30 transform rotate-3"></div>
        <div className="absolute bottom-1/3 left-0 right-0 h-8 bg-slate-700/30 transform -rotate-2"></div>
        <div className="absolute left-1/4 top-0 bottom-0 w-6 bg-slate-700/30 transform rotate-12"></div>
        <div className="absolute right-1/3 top-0 bottom-0 w-8 bg-slate-700/30 transform -rotate-6"></div>
      </div>

      {/* Safety Zones */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/30"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-20 h-20 rounded-full bg-yellow-500/10 border border-yellow-500/30"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />

      {/* Animated Traffic Dots */}
      {animatedDots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute w-2 h-2 rounded-full bg-slate-400/50"
          style={{ left: `${dot.x}%`, top: `${dot.y}%` }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: dot.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Route SVG Overlay */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Route Paths */}
        {routes?.map((route, idx) => (
          <motion.path
            key={route.type}
            d={routePaths[route.type]}
            fill="none"
            stroke={routeColors[route.type]}
            strokeWidth={selectedRoute === route.type ? 3 : 1.5}
            strokeDasharray={selectedRoute === route.type ? "0" : "4 2"}
            opacity={selectedRoute && selectedRoute !== route.type ? 0.3 : 0.8}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: idx * 0.3 }}
            className="cursor-pointer"
            onClick={() => onSelectRoute?.(route.type)}
          />
        ))}

        {/* Animated dot moving along selected route */}
        {selectedRoute && (
          <motion.circle
            r="2"
            fill={routeColors[selectedRoute]}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{
              offsetPath: `path('${routePaths[selectedRoute]}')`,
            }}
          />
        )}
      </svg>

      {/* Start Point */}
      <motion.div
        className="absolute bottom-8 left-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="relative">
          <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
            <span className="text-xs font-bold text-white">A</span>
          </div>
          <motion.div
            className="absolute inset-0 bg-blue-500 rounded-full"
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <p className="mt-1 text-xs text-slate-300 bg-slate-900/80 px-2 py-1 rounded">{start || "Start"}</p>
      </motion.div>

      {/* Destination Point */}
      <motion.div
        className="absolute top-8 right-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
      >
        <div className="relative">
          <div className="w-6 h-6 bg-emerald-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
            <span className="text-xs font-bold text-white">B</span>
          </div>
          <motion.div
            className="absolute inset-0 bg-emerald-500 rounded-full"
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <p className="mt-1 text-xs text-slate-300 bg-slate-900/80 px-2 py-1 rounded">{destination || "Destination"}</p>
      </motion.div>

      {/* Safety Incidents Icons */}
      <motion.div
        className="absolute top-1/3 left-1/2"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center border border-yellow-500/50">
          <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 right-1/3"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      >
        <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/50">
          <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </motion.div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-slate-700">
        <div className="text-xs font-medium text-slate-300 mb-2">Route Options</div>
        <div className="space-y-1">
          {routes?.map((route) => (
            <button
              key={route.type}
              onClick={() => onSelectRoute?.(route.type)}
              className={`flex items-center gap-2 text-xs transition-opacity ${
                selectedRoute === route.type ? "opacity-100" : "opacity-60 hover:opacity-100"
              }`}
            >
              <div
                className="w-3 h-1 rounded"
                style={{ backgroundColor: routeColors[route.type] }}
              />
              <span className="text-slate-300">{route.type}</span>
            </button>
          )) || (
            <>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-1 rounded bg-blue-500" />
                <span className="text-slate-300">Shortest</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-1 rounded bg-violet-500" />
                <span className="text-slate-300">Fastest</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-1 rounded bg-emerald-500" />
                <span className="text-slate-300">Safest</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
