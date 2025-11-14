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
  return (
    <div
      id="stats-panel"
      className="bg-[#0e0e1a] p-6 rounded-lg shadow-lg border-2 border-neon-green max-w-2xl mx-auto font-pixel"
    >
      <h2 className="text-2xl font-bold text-neon-green mb-4 text-center">
        Character Stats
      </h2>
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-white">{stat.name}</span>
              <span className="text-neon-green">{stat.value}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4">
              <motion.div
                className="h-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-green"
                initial={{ width: "0%" }}
                whileInView={{ width: `${stat.value}%` }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;