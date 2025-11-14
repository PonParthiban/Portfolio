import React from "react";
import { motion } from "framer-motion";

const stats = [
  { name: "Python", value: 90 },
  { name: "Machine Learning", value: 80 },
  { name: "C++", value: 70 },
  { name: "Flask", value: 75 },
  { name: "Algorithms", value: 85 },
  { name: "Linux", value: 60 },
];

const StatsPanel = () => {
  return motion(
    "div",
    {
      id: "stats-panel",
      className:
        "bg-[#0e0e1a] p-8 rounded-xl shadow-2xl border-4 border-neon-green max-w-3xl mx-auto font-pixel",
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, ease: "easeOut" },
    },
    <>
      {/* Animated Title */}
      {motion(
        "h2",
        {
          className: "text-3xl font-bold text-neon-green mb-8 text-center",
          initial: { opacity: 0, scale: 0.8 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 1, ease: "easeOut" },
        },
        "Character Stats"
      )}

      {/* Stats List */}
      <div className="space-y-6">
        {stats.map((stat, index) =>
          motion(
            "div",
            {
              key: index,
              className: "space-y-2",
              initial: { opacity: 0, x: -50 },
              whileInView: { opacity: 1, x: 0 },
              transition: { duration: 0.8, delay: index * 0.2 },
              viewport: { once: true },
            },
            <>
              {/* Stat Name and Value */}
              <div className="flex justify-between items-center">
                {motion(
                  "span",
                  {
                    className: "text-white text-lg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.5, delay: index * 0.2 },
                  },
                  stat.name
                )}
                {motion(
                  "span",
                  {
                    className: "text-neon-green text-lg",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.5, delay: index * 0.2 },
                  },
                  stat.value
                )}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-5">
                {motion("div", {
                  className:
                    "h-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-green shadow-md",
                  initial: { width: "0%" },
                  whileInView: { width: `${stat.value}%` },
                  transition: { duration: 1.2, delay: index * 0.2 },
                  viewport: { once: true },
                })}
              </div>
            </>
          )
        )}
      </div>
    </>
  );
};

export default StatsPanel;