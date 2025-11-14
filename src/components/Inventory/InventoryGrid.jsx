import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import InventoryItem from "./InventoryItem";

const InventoryGrid = () => {
  const [projects, setProjects] = useState([]);

  // Fetch project data from JSON
  useEffect(() => {
    fetch("/src/data/projects.json")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error("Error loading projects:", error));
  }, []);

  return (
    <div
      id="projects"
      className="bg-[#0e0e1a] p-6 rounded-lg shadow-lg border-2 border-neon-green"
    >
      <h2 className="text-2xl font-bold text-neon-green mb-4 font-pixel">
        Inventory
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <InventoryItem
              name={project.title}
              icon={project.icon}
              rarity={project.rarity}
              description={project.desc}
              tech={project.tech}
              link={project.link}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InventoryGrid;
