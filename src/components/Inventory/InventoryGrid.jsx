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

  return motion(
    "div",
    {
      id: "projects",
      className:
        "bg-[#0e0e1a] p-10 rounded-xl shadow-2xl border-4 border-neon-green max-w-6xl mx-auto font-pixel",
    },
    <>
      <h2 className="text-3xl font-bold text-neon-green mb-8 text-center">
        Inventory
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {projects.map((project, index) =>
          motion(
            "div",
            {
              key: index,
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.5, delay: index * 0.1 },
              className: "hover:scale-105 transition-transform duration-300",
            },
            <InventoryItem
              name={project.title}
              icon={project.icon}
              rarity={project.rarity}
              description={project.desc}
              tech={project.tech}
              link={project.link}
            />
          )
        )}
      </div>
    </>
  );
};

export default InventoryGrid;
