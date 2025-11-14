import React from "react";
import CharacterCard from "./components/Hero/CharacterCard";
import InventoryGrid from "./components/Inventory/InventoryGrid";
import StatsPanel from "./components/Stats/StatsPanel";
import QuestLog from "./components/Quests/QuestLog";
import SaveGame from "./components/Contact/SaveGame";

function App() {
  return (
    <div className="bg-[#0e0e1a] text-white font-pixel min-h-screen">
      {/* Hero Section */}
      <section id="hero" className="py-12">
        <div className="max-w-5xl mx-auto">
          <CharacterCard />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Inventory Section */}
      <section id="projects" className="py-12">
        <div className="max-w-5xl mx-auto">
          <InventoryGrid />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Stats Section */}
      <section id="stats" className="py-12">
        <div className="max-w-5xl mx-auto">
          <StatsPanel />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Quest Log Section */}
      <section id="quests" className="py-12">
        <div className="max-w-5xl mx-auto">
          <QuestLog />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-8"></div>

      {/* Save Game Section */}
      <section id="contact" className="py-12">
        <div className="max-w-5xl mx-auto">
          <SaveGame />
        </div>
      </section>
    </div>
  );
}

export default App;
