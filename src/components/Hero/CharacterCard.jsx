import React from "react";
import { motion } from "framer-motion";
import avatar from "/src/assets/images/avatar.png";

const CharacterCard = () => {
  return (
    <motion.div
      className="bg-[#0e0e1a] text-white p-6 rounded-lg shadow-lg border-2 border-neon-green max-w-md mx-auto font-pixel"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Avatar */}
      <div className="flex items-center">
        <img
          src={avatar}
          alt="Avatar"
          className="w-24 h-24 rounded-full border-4 border-neon-blue shadow-lg"
        />
        <div className="ml-4">
          <h1 className="text-2xl font-bold">Pon Parthiban A</h1>
          <p className="text-lg text-neon-green">CS Student / Developer</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4">
        <p className="text-lg">Level: 1</p>
        <div className="mt-2">
          <p className="text-sm">XP</p>
          <div className="w-full bg-gray-700 rounded-full h-4">
            <motion.div
              className="bg-neon-green h-4 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "30%" }}
              transition={{ duration: 1.5 }}
            ></motion.div>
          </div>
        </div>
        <div className="mt-2">
          <p className="text-sm">HP</p>
          <div className="w-full bg-gray-700 rounded-full h-4">
            <div
              className="bg-neon-red h-4 rounded-full"
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex justify-between">
        <motion.button
          onClick={() =>
            document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
          }
          className="bg-neon-blue text-white px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-blue transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Start Quest
        </motion.button>
        <motion.a
          href="/resume.pdf"
          download
          className="bg-neon-green text-white px-4 py-2 rounded-lg hover:scale-105 hover:shadow-neon-green transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Save File
        </motion.a>
      </div>
    </motion.div>
  );
};

export default CharacterCard;