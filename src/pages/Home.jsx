import React from "react";
import CharacterCard from "../components/Hero/CharacterCard";
import InventoryGrid from "../components/Inventory/InventoryGrid";
import StatsPanel from "../components/Stats/StatsPanel";
import QuestLog from "../components/Quests/QuestLog";
import SaveGame from "../components/Contact/SaveGame";

const Home = () => {
  return (
    <div className="bg-[#0e0e1a] text-white font-pixel">
      {/* Hero Section */}
      <section id="hero" className="py-12">
        <CharacterCard />
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Inventory Section */}
      <section id="projects" className="py-12">
        <InventoryGrid />
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Stats Section */}
      <section id="stats" className="py-12">
        <StatsPanel />
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Quest Log Section */}
      <section id="quests" className="py-12">
        <QuestLog />
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Save Game Section */}
      <section id="contact" className="py-12">
        <SaveGame />
      </section>
    </div>
  );
};

export default Home;