import React from "react";
import { motion } from "framer-motion";

/**
 * Card de estatística reutilizável.
 * Props: title, value, delta (string)
 */
export default function StatCard({ title, value, delta }) {
  return (
    <motion.div
      whileHover={{ translateY: -6 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="glass p-4 rounded-lg flex items-start justify-between"
    >
      <div>
        <div className="text-xs text-muted uppercase tracking-wider">{title}</div>
        <div className="mt-2 text-2xl font-semibold neon">{value}</div>
        <div className="text-sm text-neonPurple mt-1">{delta}</div>
      </div>

      <div className="flex items-center justify-center w-12 h-12 rounded-md bg-gradient-to-br from-neonBlue to-neonPurple shadow-neon-glow">
        <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="none"><path d="M4 12h4l2 6 6-12 2 6h4" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
      </div>
    </motion.div>
  );
}