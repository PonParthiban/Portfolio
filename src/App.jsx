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
      <section id="hero" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <CharacterCard />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-12"></div>

      {/* Inventory Section */}
      <section id="projects" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-neon-green text-center mb-8">
            Inventory
          </h2>
          <InventoryGrid />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-12"></div>

      {/* Stats Section */}
      <section id="stats" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-neon-green text-center mb-8">
            Character Stats
          </h2>
          <StatsPanel />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-12"></div>

      {/* Quest Log Section */}
      <section id="quests" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-neon-green text-center mb-8">
            Quest Log
          </h2>
          <QuestLog />
        </div>
      </section>

      {/* Neon Separator */}
      <div className="h-1 bg-gradient-to-r from-neon-blue to-neon-green my-12"></div>

      {/* Save Game Section */}
      <section id="contact" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-neon-green text-center mb-8">
            Save Game
          </h2>
          <SaveGame />
        </div>
      </section>
    </div>
  );
}

export default App;
