import React from "react";
import { motion } from "framer-motion";

const InventoryItem = ({ name, description, tech, link, icon, rarity }) => {
  // Define rarity-based border colors
  const rarityColors = {
    common: "border-gray-400",
    rare: "border-blue-400",
    epic: "border-purple-400",
    legendary: "border-yellow-400",
  };

  return (
    <motion.div
      className={`relative bg-[#0e0e1a] p-4 rounded-lg shadow-lg border-4 ${
        rarityColors[rarity] || "border-gray-400"
      } hover:scale-105 hover:shadow-lg transition-transform duration-300`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Icon */}
      <div className="flex justify-center">
        <img
          src={icon}
          alt={name}
          className="w-16 h-16 object-contain mb-4"
        />
      </div>

      {/* Title */}
      <h3 className="text-center text-lg font-bold text-white font-pixel">
        {name}
      </h3>

      {/* Tooltip for description */}
      <div className="absolute top-0 left-0 w-full h-full opacity-0 hover:opacity-100 bg-black bg-opacity-80 text-white p-2 rounded-lg transition-opacity duration-300 flex items-center justify-center text-sm">
        {description}
      </div>

      {/* Tech Tags */}
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {tech.map((item, index) => (
          <span
            key={index}
            className="bg-gray-700 text-white text-xs px-2 py-1 rounded-full"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Inspect Item Button */}
      <div className="mt-4 text-center">
        <motion.a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-neon-blue text-white px-4 py-2 rounded-lg hover:shadow-neon-blue transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Inspect Item
        </motion.a>
      </div>
    </motion.div>
  );
};

export default InventoryItem;
