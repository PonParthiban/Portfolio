import React, { useState } from "react";
import { motion } from "framer-motion";

const quests = {
  completed: [
    { title: "Pneumonia Detector", description: "Built Flask+ML app" },
    { title: "Desktop Assistant", description: "Python automation tool" },
  ],
  current: [
    { title: "Building RPG Portfolio Website", description: "Creating an interactive portfolio with RPG-style UI." },
  ],
  future: [
    { title: "AI Assistant v2 with Local LLM", description: "Enhance AI assistant with local LLM features." },
  ],
};

const QuestLog = () => {
  const [expanded, setExpanded] = useState(null);

  const toggleExpand = (section) => {
    setExpanded(expanded === section ? null : section);
  };

  const sectionIcons = {
    completed: "✔️", // Checkmark
    current: "⏳", // Hourglass
    future: "⭐", // Star
  };

  return (
    <div className="bg-[#0e0e1a] p-6 rounded-lg shadow-lg border-2 border-neon-green max-w-2xl mx-auto font-pixel">
      <h2 className="text-2xl font-bold text-neon-green mb-4 text-center">
        Quest Log
      </h2>
      <div className="space-y-4">
        {Object.entries(quests).map(([section, items]) => (
          <div key={section}>
            {/* Section Header */}
            <button
              onClick={() => toggleExpand(section)}
              className="w-full text-left text-lg font-bold text-white bg-neon-blue px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform flex items-center"
            >
              <span className="mr-2">{sectionIcons[section]}</span>
              {section.charAt(0).toUpperCase() + section.slice(1)} Quests
            </button>

            {/* Section Content */}
            <motion.div
              className="overflow-hidden"
              initial={{ height: 0 }}
              animate={{ height: expanded === section ? "auto" : 0 }}
              transition={{ duration: 0.5 }}
            >
              <ul className="mt-2 space-y-2">
                {items.map((item, index) => (
                  <li
                    key={index}
                    className="bg-gray-800 text-white p-4 rounded-lg shadow-md border-l-4 border-neon-green"
                  >
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-sm">{item.description}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestLog;